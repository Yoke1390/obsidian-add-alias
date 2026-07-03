# Add Alias

> 🇯🇵 日本語版は [README.ja.md](README.ja.md) を参照してください。

An [Obsidian](https://obsidian.md) plugin that adds one or more **aliases** to the current note's frontmatter through a fast, keyboard-only prompt.

Run the command, type an alias, and press **Enter** — done. Need several aliases at once? Press **Shift+Enter** to spawn another input field and keep typing.

See the [Obsidian aliases documentation](https://help.obsidian.md/aliases) for what aliases are and how they behave.

## Features

- **One command, then just type.** The prompt opens with an input already focused — no clicking around the Properties panel.
- **Enter to confirm, Shift+Enter to add another field.** Add the 2nd, 3rd, 4th… alias without ever touching the mouse.
- **Writes directly to frontmatter.** Uses Obsidian's official `processFrontMatter` API, so it creates the frontmatter block if the note doesn't have one and preserves everything else.
- **Safe merging.** Existing `aliases` (whether stored as a single string or a list) are kept. Duplicates and blank entries are skipped automatically.
- **IME-friendly.** Confirming a Japanese/Chinese/Korean IME conversion with Enter will **not** accidentally submit the form (`isComposing` is respected).
- **Clear feedback.** A notice reports how many aliases were added (e.g. *"Added 2 aliases"*), or tells you when they were all already present.

## Installation

### Via BRAT (recommended for now)

Until this plugin is available in the official Community plugins store, the easiest way to install and auto-update it is [BRAT](https://github.com/TfTHacker/obsidian42-brat):

1. Install and enable the **BRAT** plugin from Community plugins.
2. Run the command **"BRAT: Add a beta plugin for testing"**.
3. Enter the repository path: `Yoke1390/obsidian-add-alias`.
4. BRAT installs the latest release and keeps it updated automatically.
5. Enable **Add Alias** in **Settings → Community plugins**.

### Manual installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/Yoke1390/obsidian-add-alias/releases) (or build them yourself — see below).
2. Create a folder named `add-alias` inside your vault's plugins directory:
   ```
   <your-vault>/.obsidian/plugins/add-alias/
   ```
3. Copy `main.js`, `manifest.json`, and `styles.css` into that folder.
4. In Obsidian, open **Settings → Community plugins**, reload the plugin list, and enable **Add Alias**.

### Building from source

```bash
git clone https://github.com/Yoke1390/obsidian-add-alias.git
cd obsidian-add-alias
npm install
npm run build      # produces main.js
```

Then copy `main.js` and `manifest.json` into your vault as described above.
Use `npm run dev` to rebuild automatically while developing.

## Usage

1. Open the note you want to add aliases to.
2. Open the Command Palette (`Cmd/Ctrl + P`) and run **"Add alias to current note"**.
   - Tip: assign a hotkey in **Settings → Hotkeys** for even faster access.
3. Type an alias.
4. Choose how to proceed:

| Key | Action |
| --- | --- |
| **Enter** | Confirm all fields, write them to the frontmatter, and close. |
| **Shift+Enter** | Add another input field below (repeat as many times as you like). |
| **Esc** | Cancel without making changes. |

The command only appears when a Markdown note is active.

### Example

Running the command on a note, entering `PKM` and (via Shift+Enter) `Personal Knowledge Management`, produces:

```yaml
---
aliases:
  - PKM
  - Personal Knowledge Management
---
```

If the note already had `aliases: [Zettelkasten]`, the result becomes a merged list with no duplicates.

## How is this different from built-in features and other plugins?

Adding an alias is, of course, already *possible* in vanilla Obsidian. This plugin exists because none of the existing options offer the same one-command, keyboard-only, batch-entry workflow.

| Option | What it does | Why this plugin is different |
| --- | --- | --- |
| **Properties panel** (core) | Edit the `aliases` List property inline as pill-shaped fields. | Always an in-note form you navigate manually; there is no "type an alias → Enter → done" command, and no dedicated batch-entry flow. |
| **"Add file property"** command (core) | Jumps into the Properties editor (`Cmd/Ctrl + ;`). | Still drops you into the same inline form — it doesn't open a focused prompt purpose-built for aliases. |
| **MetaEdit / Metadata Menu** | General-purpose frontmatter/field editors. | Broad, configuration-heavy tools. Largely superseded by core Properties for simple cases; no lightweight alias-only prompt. |
| **Note aliases** (pulsovi) | Saves a wikilink's display text into the **linked** note's aliases. | Automates aliases on *other* notes via links — not manual entry on the note you're viewing. |
| **Alias from heading** (basham) | Treats a note's first heading as an implicit alias. | Auto-derives an alias; you can't type arbitrary ones. |
| **Link with alias / Alias Picker** | Create or pick aliases as part of a *linking* workflow. | Centered on link creation, not on quickly appending aliases to the current note. |
| **QuickAdd / Templater** | Can replicate this with `inputPrompt()` + `processFrontMatter` scripts. | Only if *you* write and maintain the script. This plugin is a ready-made command with IME handling and safe merging built in. |

> ⚠️ Note: the plugins named **"Command Alias"** and **"Aliasor"** are unrelated — they create shortcuts for Obsidian *commands*, not note aliases.

**In short:** if you frequently add aliases and want to do it with a single command and the keyboard alone — including entering several at once — this plugin fills a gap that neither the core Properties UI nor existing alias plugins cover.

## License

MIT
