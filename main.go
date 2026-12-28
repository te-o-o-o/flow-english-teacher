// Flow English Teacher coaches the user's English inside Claude Code.
// "start" and "stop" are the plugin's hooks; no argument prints progress.
package main

import (
	"bufio"
	_ "embed"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"slices"
	"sort"
	"strings"
	"time"
)

//go:embed rules.md
var rules string

var levels = []string{"A1", "A2", "B1", "B2", "C1", "C2"}

const (
	placement = 3  // messages before a first level is given
	window    = 10 // messages between two level changes
	recent    = 50 // messages in which recurring mistakes are counted
)

// entry holds tags only, never the user's sentences: prompts can contain secrets.
type entry struct {
	Time  time.Time `json:"time"`
	Level string    `json:"level"`
	Tags  []string  `json:"tags,omitempty"`
}

// The footer must close the message, so an example quoted mid-answer is not counted.
var (
	footer = regexp.MustCompile(`(?:^|\n)\**📝 EN · (A1|A2|B1|B2|C1|C2)\**[ \t]*((?:\n+- [^\n]*)*)\s*$`)
	tag    = regexp.MustCompile(`(?m)\[([a-z0-9-]+)\][ \t]*$`)
)

func parse(message string) (entry, bool) {
	m := footer.FindStringSubmatch(strings.ReplaceAll(message, "\r\n", "\n"))
	if m == nil {
		return entry{}, false
	}
	e := entry{Level: m[1]}
	for _, t := range tag.FindAllStringSubmatch(m[2], -1) {
		e.Tags = append(e.Tags, t[1])
	}
	return e, true
}

func median(entries []entry) int {
	var v []int
	for _, e := range entries {
		v = append(v, slices.Index(levels, e.Level))
	}
	sort.Ints(v)
	return v[len(v)/2]
}

// level moves one step at most per full window, so a single good or bad day
// does not change it. It returns "" until there is enough to go on.
func level(entries []entry) string {
	if len(entries) < placement {
		return ""
	}
	current := median(entries[:placement])
	for i := placement; i+window <= len(entries); i += window {
		switch m := median(entries[i : i+window]); {
		case m > current:
			current++
		case m < current:
			current--
		}
	}
	return levels[current]
}

func recurring(entries []entry) []string {
	count := map[string]int{}
	for _, e := range entries[max(0, len(entries)-recent):] {
		for _, t := range e.Tags {
			count[t]++
		}
	}
	var tags []string
	for t, n := range count {
		if n > 1 {
			tags = append(tags, t)
		}
	}
	sort.Slice(tags, func(i, j int) bool {
		if count[tags[i]] != count[tags[j]] {
			return count[tags[i]] > count[tags[j]]
		}
		return tags[i] < tags[j]
	})
	return tags[:min(5, len(tags))]
}

func summary(entries []entry) string {
	l := level(entries)
	if l == "" {
		l = "not known yet, assume B1"
	}
	r := strings.Join(recurring(entries), ", ")
	if r == "" {
		r = "none yet"
	}
	return fmt.Sprintf("Current level: %s\nRecurring mistakes: %s\nEnglish messages so far: %d\n", l, r, len(entries))
}

// ownLanguage picks what to explain mistakes in. English is skipped: someone who
// practises it may well have set everything to it. "" means nothing else was found.
func ownLanguage(candidates []string) string {
	for _, c := range candidates {
		c, _, _ = strings.Cut(strings.TrimSpace(c), ".") // fr_FR.UTF-8
		l := strings.ToLower(c)
		// It ends up in a prompt: a name or a code, nothing longer.
		if languageName.MatchString(c) && l != "c" && l != "posix" && l != "en" && !strings.HasPrefix(l, "en-") && !strings.HasPrefix(l, "en_") && !strings.HasPrefix(l, "english") {
			return c
		}
	}
	return ""
}

var (
	languageName = regexp.MustCompile(`^\pL[\pL\pM ()_-]{0,39}$`)
	appleTag     = regexp.MustCompile(`[A-Za-z]{2,3}(?:-[A-Za-z0-9]+)*`)
)

// languages lists the person's languages: the one set in Claude Code, then the system's.
func languages() []string {
	var found []string
	dir := os.Getenv("CLAUDE_CONFIG_DIR")
	if home, err := os.UserHomeDir(); dir == "" && err == nil {
		dir = filepath.Join(home, ".claude")
	}
	var settings struct {
		Language string `json:"language"`
	}
	if b, err := os.ReadFile(filepath.Join(dir, "settings.json")); err == nil && json.Unmarshal(b, &settings) == nil {
		found = append(found, settings.Language)
	}
	switch runtime.GOOS {
	case "darwin":
		out, _ := exec.Command("defaults", "read", "-g", "AppleLanguages").Output()
		found = append(found, appleTag.FindAllString(string(out), -1)...)
	case "windows":
		out, _ := exec.Command("reg", "query", `HKCU\Control Panel\International\User Profile`, "/v", "Languages").Output()
		if _, list, ok := strings.Cut(string(out), "REG_MULTI_SZ"); ok {
			found = append(found, strings.Split(strings.TrimSpace(list), `\0`)...)
		}
	default:
		found = append(found, strings.Split(os.Getenv("LANGUAGE"), ":")...)
		found = append(found, os.Getenv("LC_ALL"), os.Getenv("LC_MESSAGES"), os.Getenv("LANG"))
	}
	return found
}

func logPath() (string, error) {
	dir := os.Getenv("FLOW_ENGLISH_TEACHER_DIR")
	if dir == "" {
		base, err := os.UserConfigDir()
		if err != nil {
			return "", err
		}
		dir = filepath.Join(base, "flow-english-teacher")
	}
	return filepath.Join(dir, "log.jsonl"), nil
}

func load(path string) ([]entry, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	defer f.Close()
	var entries []entry
	s := bufio.NewScanner(f)
	for s.Scan() {
		var e entry
		// A damaged line costs one message of history, not the whole log.
		if json.Unmarshal(s.Bytes(), &e) == nil && slices.Contains(levels, e.Level) {
			entries = append(entries, e)
		}
	}
	return entries, s.Err()
}

func record(path string, in io.Reader) error {
	var hook struct {
		Message string `json:"last_assistant_message"`
		Active  bool   `json:"stop_hook_active"`
	}
	if err := json.NewDecoder(in).Decode(&hook); err != nil {
		return err
	}
	e, ok := parse(hook.Message)
	if !ok || hook.Active {
		return nil
	}
	e.Time = time.Now().UTC()
	line, err := json.Marshal(e)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return err
	}
	f, err := os.OpenFile(path, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o600)
	if err != nil {
		return err
	}
	_, err = f.Write(append(line, '\n'))
	return errors.Join(err, f.Close())
}

func run(args []string) error {
	path, err := logPath()
	if err != nil {
		return err
	}
	cmd := strings.Join(args, " ")
	if cmd == "stop" {
		return record(path, os.Stdin)
	}
	if cmd != "" && cmd != "start" {
		return fmt.Errorf("usage: flow-english-teacher [start|stop]")
	}
	entries, err := load(path)
	if err != nil {
		return err
	}
	if cmd == "start" {
		fmt.Print(rules, "\n## Learner\n\n")
	}
	fmt.Print(summary(entries))
	if l := ownLanguage(languages()); l != "" {
		fmt.Println("Own language:", l)
	}
	return nil
}

func main() {
	if err := run(os.Args[1:]); err != nil {
		fmt.Fprintln(os.Stderr, "flow-english-teacher:", err)
		os.Exit(1) // not 2: that would block Claude
	}
}
