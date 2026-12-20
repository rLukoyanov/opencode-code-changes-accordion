# opencode-code-changes-accordion

OpenCode Desktop GUI plugin that shows each assistant turn's code changes as collapsible diff accordions in the chat.

## Screenshots

| Collapsed | Expanded |
| --- | --- |
| ![Collapsed changes card](docs/changes-collapsed.png) | ![Expanded file diff](docs/changes-expanded.png) |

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

## Enable

Open **Settings › Extensions › Plugins**, enable **Code Changes Accordion**, and click **Reload** if needed.

## Requirements

OpenCode Desktop with GUI plugin contract `1.22`.

## License

MIT
