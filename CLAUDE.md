# flow-english-teacher

| File | Role | Rule |
|---|---|---|
| `rules.md` | what Claude is told: when and how to correct | `{tags}` is filled in from the lessons |
| `hooks/level.ts` | reads the footers: level, habits, own language | never stores the user's sentences |
| `hooks/hooks.json` | wires the hooks and the band | |
| `hooks/lessons.ts` | the lessons, and which comes next | written in English |
| `hooks/language.ts` | puts the lessons up to B1 in the learner's language | asks a model once per language, never at a click |
| `hooks/french.ts` | the French, by hand | a new lesson up to B1 needs its line here |
| `hooks/register.tsx` | the band above the prompt | thin: no choice of lesson here; the desktop app has its own layout |
| `hooks/face.ts` | the terminal's fox, a PNG per pose | made from `docs/face.svg`, not by hand |
| `hooks/talk.ts` | asks for a lesson about the conversation, and checks what comes back | nothing private may be kept |
| `hooks/remarks.ts` | what the fox says | easy English, jokes about itself only |
| `hooks/icon.tsx` | the desktop app's fox, on screen | runs apart from the hooks: it can only post messages |
| `hooks/fox.ts` | the fox's pixels and what it does at each moment | one letter per pixel, no Claude Code in it |

Commands: `claude plugin validate . && claude plugin test .`, `claude --plugin-dir "$PWD"`.

Commit scopes: `rules`, `lessons`, `level`, `band`.

Trap: the footer shape is defined in both `rules.md` and `FOOTER` in `hooks/level.ts`. Change them together.

Trap: each example marks what a quiz hides as `{answer|hint}`.

Trap: a live test must leave Claude Code with ctrl+c twice. Killed too early, twice, Claude Code decides fullscreen fails on this machine and turns it off (`/tui fullscreen` brings it back).
