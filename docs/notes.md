# Notes

- The language of a message is detected by Claude, not by code: mixed messages defeat simple detectors.
- The plugin reads the footer from Claude's reply when the turn ends, so logging needs no tool call or permission prompt.
- The level is recomputed from the log each session. It is Claude's estimate, not an exam result.
- The level given to Claude is refreshed at session start only, not mid-session.

- It was a Go program first, called by hooks. Every person had to build it, and without it there were no corrections: it is all TypeScript inside the plugin now, so installing is one line on every system.
- Lessons are written by hand, not generated: a click is instant, costs no tokens and cannot invent a rule.
- The learner's own language comes from the settings, never from their messages: nothing they write is stored. English is skipped, since someone who practises it may have set everything to it.
- Other languages are translated by a model once, from the English text, and checked for shape only: a wrong nuance can slip in. English and French are by hand.
- The quiz field sits on the line itself: Claude Code gives the keyboard to a field the person clicks, not to one drawn after a button press, and the keys would go to the prompt.
- A quiz takes the synonyms its lesson lists. Another correct word is still marked wrong, so the card shows the expected one rather than explaining the mistake.
- In the desktop app, a Box gets rounded corners from `borderStyle="round"`: not documented, seen in version 20.3155.1. An SVG label put the row out of line.
- The grade covers the last 10 answers, so it follows progress. A quiz whose answer was shown is replaced on Close: asking it again would be a free point.
- The desktop app frames anything above the prompt across the whole width, so the folded teacher is an icon that floats from the `BesidePrompt` cell. That place takes no picture, so it is drawn in pixels, a Box per run.
- The fox moves even where the system asks for less motion: a still fox looked like a bug. "Calm the fox" is drawn only there, and is kept.
- In the desktop app a field is drawn without a button when it has no `submitLabel`, so it can sit inside a sentence.
- A pixel fox was tried in the terminal, 12 then 8 columns wide: too big and too coarse, since a character is two pixels at best. So there it is a real picture, two columns wide, in terminals that show them (kitty, Ghostty, iTerm2 in fullscreen), swapped to blink. Claude Code 2.1.358 does not know herdr's name (`libghostty`) and draws the dot there, unless `CLAUDE_CODE_FORCE_TERMINAL_IMAGES=1` (anthropics/claude-code#101306). Checked with herdr 0.9.5.
- Lessons from the conversation are written by Haiku. Searching the messages for the words of our own lessons was free, but matched 1 message in 73: people mostly write in their own language. One request is about 1,100 tokens in and 700 out.
- The desktop app runs Claude Code through the SDK: `session.start` says `isInteractive: false` and no surface, as for `claude -p`. What needs a person waits for the icon to say it shows.
- "Got it" is kept by Claude Code's plugin store, not in the log.

## Verified

- macOS (arm64), Claude Code 2.1.358: tests, and real sessions in French, English and mixed, and the lesson band and its mode button used with the mouse in a simulated terminal.
- macOS, Claude Desktop 20.3155.1, Code tab, local session, dark theme: the band, by hand. Light theme: not seen.
- Linux, Windows: the tests run in CI; the band and the detection of the system's language have not run there.
