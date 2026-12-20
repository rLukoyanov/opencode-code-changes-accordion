# opencode-code-changes-accordion

GUI-плагин для **OpenCode Desktop**: показывает изменения кода под каждым завершённым ответом ассистента в виде аккордеонов.

## Скриншоты

| Свёрнутая карточка | Раскрытый файл с diff |
| --- | --- |
| ![Свёрнутая карточка изменений](docs/changes-collapsed.png) | ![Раскрытый diff файла](docs/changes-expanded.png) |

## Возможности

- Карточка «Изменения кода» с количеством файлов и цветными итогами `+added` / `−removed`.
- Один аккордеон на изменённый файл: путь, `+N −M`, при раскрытии — inline unified diff.
- Diff рисуется безопасно, моноширинными строками `ui.text`:
  - добавления — фон `status-success-bg`, текст `status-success`;
  - удаления — фон `status-danger-bg`, текст `status-danger`;
  - контекст — `text-base`, хунки `@@ … @@` — `text-faint`.
- Нативный `ui.diffView` не используется: на кастомных патчах он вызывал панику `index_out_of_bounds` в `rune-kit-core/src/diff/view.rs`.
- Источник данных:
  1. `GET /api/session/:id/diff?from=<user message id>` — дифф конкретного хода в git-репозиториях;
  2. fallback: патчи из `metadata.files` инструментов `edit`/`write` этого хода (работает и вне git).
- Требуется OpenCode Desktop с контрактом GUI-плагинов `1.22`.

## Установка

### Из GitHub

```sh
opencode plugin add github:rLukoyanov/opencode-code-changes-accordion
```

Или добавь путь к клонированному репозиторию в `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    "/absolute/path/to/opencode-code-changes-accordion"
  ]
}
```

### Локально

```sh
git clone https://github.com/rLukoyanov/opencode-code-changes-accordion.git
```

Затем укажи абсолютный путь к папке в `plugins` в `~/.config/opencode/opencode.jsonc`.

## Включение

1. Открой **Settings › Extensions › Plugins** в OpenCode Desktop.
2. Найди **Code Changes Accordion** и включи его (Desktop попросит подтвердить локальный плагин).
3. При необходимости нажми **Reload**.

После этого под завершённым ответом ассистента появится карточка с аккордеонами изменённых файлов.

## Структура

```text
.
├── gui/
│   ├── plugin.toml   # манифест GUI-плагина (contract 1.22)
│   └── init.js       # window half: слот session.message.footer
├── package.json
├── README.md
└── LICENSE
```

## Ограничения

- Плагин рассчитан на OpenCode Desktop (GUI-плагины), в TUI он не отображается.
- Показываются изменения, сделанные инструментами `edit`/`write`, а в git-репозиториях — все изменения хода через turn-diff API.
- Длинные диффы обрезаются после 400 строк на файл.

## Лицензия

MIT
