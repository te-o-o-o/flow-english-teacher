<h1 align="center">flow-english-teacher</h1>
<p align="center">Write to Claude in your language or in English. Only your English gets corrected. The rest is your problem.</p>
<p align="center"><sub>v0.1.0 · TypeScript · Claude Code plugin · MIT</sub></p>
<p align="center"><a href="#features">Features</a> · <a href="#install">Install</a> · <a href="#usage">Usage</a> · <a href="#development">Development</a></p>

## Features

- **Knows when to correct**: English sentences only, never your own language, code or pasted text.
- **Work first**: Claude does the task, then adds a short footer.
- **Follows your level**: from one basic fix explained in your language (A2) to nuance explained in English (C1). It moves one step at most every 10 English messages.
- **Speaks your language**: found from Claude Code's `language` setting, then your system's, skipping English. The lessons come in English and French; for another language, Claude (Haiku) translates the basic ones once, from your plan, and they stay on your disk.
- **Remembers your habits**: mistakes you repeat take priority.
- **A small lesson above the prompt**: click it for a tense, an irregular verb, a phrasal verb, a construction or an expression, with an example. 128 of them, all stored on your disk and picked from your repeated mistakes, then your level.
- **Private log**: levels and mistake types are saved on your disk, never your sentences.

## Install

In Claude Code:

```
/plugin install flow-english-teacher --marketplace te-o-o-o/flow-english-teacher
```

In the Claude desktop app: **+** next to the message box, **Plugins**, **Add marketplace** with `te-o-o-o/flow-english-teacher`, then **Add plugin**.

Then open a new session. Nothing to build or download, and nothing to pay on top of your Claude plan.

## Usage

In the Claude desktop app (Code tab, local session), a small fox sits on the message box, at its left: click it to open the teacher, and again to fold it. Folded, it hops, looks around, wags its tail and takes short naps; open, it reads along with a magnifying glass, and jumps when your answer is right. If your system asks for less motion, **Calm the fox** makes it hold still.

Write to Claude as usual. Say "stop correcting me" to pause it for the session.

The line shows either the lesson's title or a sentence to complete. The button at its right picks which: `mix` (both, at random), `lesson` or `quiz`. Your choice is kept.

In the terminal, a tiny fox opens the line. It blinks, and reacts to your answers, where the terminal shows pictures (Ghostty, kitty, iTerm2); elsewhere it is a dot. Inside herdr, start Claude Code with `CLAUDE_CODE_FORCE_TERMINAL_IMAGES=1`.

In the desktop app, you write in the gap of the sentence, and the fox reviews your answer. **Show me** gives up, **I know this one** never shows it again.

In the terminal, for a quiz, click `→ type your answer`, type it and press Enter: capitals, punctuation and contractions do not matter. Common synonyms count too, but not the hint itself. Clicking the sentence gives up and shows the answer. Your grade covers your last 10 answers; giving up does not count.

Now and then, a lesson comes from your conversation: the English you would need to say what you just wrote. The fox shows a **!**, or the line a **✦ From your chat** button: click it. These lessons stay on your computer and come back as quizzes. Claude Haiku writes them from your last message and the start of the answer, at most one every few messages; it counts a little in your usage. To turn it off, set **Lessons from the conversation** to false in the plugin's settings.

Click the line to open the lesson: **Got it** never shows it again, **Next** picks another, **Close** folds it. From the keyboard: `ctrl+x` `tab`, then `g`, `n`, `c`, or `m` for the mode once it is open.

To know your level and the mistakes you repeat, ask Claude: "what is my English level?".

## Development

```sh
claude plugin validate . && claude plugin test .
claude --plugin-dir "$PWD"
```

## License

[MIT](LICENSE)
