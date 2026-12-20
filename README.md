# opencode-code-changes-accordion

OpenCode Desktop GUI plugin that shows each assistant turn's code changes as collapsible diff accordions in the chat.

## Screenshots

| Collapsed | Expanded |
| --- | --- |
| ![Collapsed changes card](docs/changes-collapsed.png) | ![Expanded file diff](docs/changes-expanded.png) |

## Features

- One accordion per changed file with `+added −deleted` and inline diff.
- Line numbers, colored add/remove rows, and **Expand all / Collapse all**.
- **Open** button on every file to open it in an OpenCode editor tab.
- Uses the turn diff API in git repositories; falls back to `edit`/`write` tool patches elsewhere.
- Safe text-based diff renderer (no native `ui.diffView`).

## Install

```sh
opencode plugin add github:rLukoyanov/opencode-code-changes-accordion
```

Or add the local path to `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": ["/absolute/path/to/opencode-code-changes-accordion"]
}
```

## Options

```jsonc
{
  "plugins": [
    {
      "package": "/absolute/path/to/opencode-code-changes-accordion",
      "options": {
        "maxLines": 400,
        "autoOpen": "none"
      }
    }
  ]
}
```

| Option | Values | Default | Description |
| --- | --- | --- | --- |
| `maxLines` | `50`–`5000` | `400` | Maximum diff lines rendered per file. |
| `autoOpen` | `"none"`, `"single"`, `"all"` | `"none"` | Open files automatically when a turn finishes. `"single"` opens only single-file turns. |

## Enable

Open **Settings › Extensions › Plugins**, enable **Code Changes Accordion**, and click **Reload** if needed.

## Development

```sh
npm run check
npm test
```

## Requirements

OpenCode Desktop with GUI plugin contract `1.22`.

## License

MIT
