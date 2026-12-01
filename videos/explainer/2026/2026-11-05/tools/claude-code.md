# Claude Code

> Claude Code terminal scene for Remotion.

Source: https://remotionui.com/docs/components/claude-code

## Installation

```bash
npx remotion-ui@latest add claude-code
```

Animated Claude Code welcome terminal with what's-new panel and CLI prompt typing.

## Usage

```tsx
import { ClaudeCode } from "@/remotion/scenes/claude-code";

<ClaudeCode prompt='edit src/theme.ts to add a dark mode toggle' />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Claude Code v2.0.0"` | Legend label on the dashed welcome box. |
| `userName` | `string` | `"Meaghan"` | Welcome message name. |
| `model` | `string` | `"Opus 4.8 • Max 20x"` | Active model label. |
| `cwd` | `string` | `"/users/meaghan/code/apps"` | Working directory shown in the welcome panel. |
| `placeholder` | `string` | `'Try "edit <filepath> to ..."'` | CLI prompt placeholder before typing. |
| `prompt` | `string` | `"edit src/theme.ts to add a dark mode toggle"` | Command typed at the CLI prompt. |
| `accentColor` | `string` | `"#D97757"` | Dashed border and highlight color. |
| `theme` | `"light" \| "dark"` | `"dark"` | Light or dark terminal palette. |
| `speed` | `number` | `1` | Animation speed multiplier. |

## Related

- [Terminal Simulator](https://remotionui.com/docs/components/terminal-simulator.md)
- [Code Reveal](https://remotionui.com/docs/components/code-reveal.md)
- [OpenCode](https://remotionui.com/docs/components/opencode.md)

## Machine-readable references

- Props and usage as JSON: https://remotionui.com/ai/components/claude-code.json
- Component index: https://remotionui.com/ai/components.json
