# flow-english-teacher

| File | Role | Rule |
|---|---|---|
| `rules.md` | what Claude is told: when and how to correct | embedded in the binary: rebuild after editing |
| `main.go` | hooks (`start`, `stop`), level, log | never stores the user's sentences |
| `hooks/hooks.json` | wires the hooks and the band | |
| `hooks/lessons.ts` | the lessons, and which comes next | French up to B1, English after |
| `hooks/register.tsx` | the band above the prompt | thin: no choice of lesson here; the desktop app has its own layout |
| `hooks/pill.ts` | the desktop app's coloured label | muted colours, one for dark and one for light |

Commands: `go vet ./... && go test ./...`, `claude plugin validate . && claude plugin test .`, `go build -o flow-english-teacher .`, `claude --plugin-dir "$PWD"`.

Commit scopes: `rules`, `lessons`, `level`, `band`.

Trap: the footer shape is defined in both `rules.md` and the `footer` regexp in `main.go`. Change them together.

Trap: `lessons.ts` parses what `flow-english-teacher` prints (`summary` in `main.go`), and its tags must be listed in `rules.md`. Each example marks what a quiz hides as `{answer|hint}`.
