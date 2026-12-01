# Terminal Simulator

> A terminal window that types a command, streams build steps, and hands the prompt back.

Source: https://remotionui.com/docs/components/terminal-simulator

## Installation

```bash
npx remotion-ui@latest add terminal-simulator
```

The scene plays a full shell beat: the command types itself at the prompt, each
step prints with a spinner, the spinner strokes into a check as the step
resolves alongside its timing, and the prompt returns with a blinking caret,
the signal a real terminal gives you when the work is done.

Steps resolve in order. Give a step a longer `work` (in seconds) when it should
visibly hold, and a `tone` of `warn` or `error` when it should not land clean.

## Usage

```tsx
import { TerminalSimulator } from "@/remotion/scenes/terminal-simulator";

<TerminalSimulator command="pnpm build" summary="done in 4.2s" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `command` | `string` | `"pnpm registry:build"` | Command typed at the prompt before anything runs. |
| `steps` | `TerminalStep[]` | - | Steps printed in order; each spins, then resolves to a glyph and timing. |
| `summary` | `string` | `"6 blocks · 1.9 MB · done in 4.2s"` | Dim line printed after the last step. |
| `prompt` | `string` | `"~/remotion-ui"` | Prompt prefix, usually a working directory. |
| `title` | `string` | `"Build output"` | Terminal window title. |
| `shell` | `string` | `"zsh"` | Shell label on the right of the header. |
| `accentColor` | `string` | `"#E8B86D"` | Prompt, spinner and glow color. |
| `theme` | `"dark" \| "light"` | `"dark"` | Terminal palette. |
| `speed` | `number` | `1` | Animation speed multiplier. |
| `zoom` | `number` | `1` | Multiplies the fitted stage scale; raise it when the log has to stay legible at tile size. |

## Related

- [Code Reveal](https://remotionui.com/docs/components/code-reveal.md)
- [Claude Code](https://remotionui.com/docs/components/claude-code.md)
- [OpenCode](https://remotionui.com/docs/components/opencode.md)

## Machine-readable references

- Props and usage as JSON: https://remotionui.com/ai/components/terminal-simulator.json
- Component index: https://remotionui.com/ai/components.json
