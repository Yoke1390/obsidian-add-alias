import { App, Modal, Notice, Plugin, TFile } from "obsidian";

export default class AddAliasPlugin extends Plugin {
	onload() {
		this.addCommand({
			id: "add-alias",
			name: "Add alias to current note",
			checkCallback: (checking: boolean) => {
				const file = this.app.workspace.getActiveFile();
				if (!file || file.extension !== "md") {
					return false;
				}
				if (!checking) {
					new AddAliasModal(this.app, file).open();
				}
				return true;
			},
		});
	}
}

class AddAliasModal extends Modal {
	private file: TFile;
	private inputsEl: HTMLElement;

	constructor(app: App, file: TFile) {
		super(app);
		this.file = file;
	}

	onOpen() {
		const { contentEl } = this;
		this.setTitle(`Add alias: ${this.file.basename}`);

		this.inputsEl = contentEl.createDiv();
		this.addInput();

		const hintEl = contentEl.createEl("div", {
			text: "Enter to confirm · Shift+Enter to add another alias",
		});
		hintEl.style.marginTop = "8px";
		hintEl.style.fontSize = "var(--font-ui-smaller)";
		hintEl.style.color = "var(--text-muted)";
	}

	onClose() {
		this.contentEl.empty();
	}

	private addInput() {
		const input = this.inputsEl.createEl("input", {
			type: "text",
			placeholder: "Alias",
		});
		input.style.display = "block";
		input.style.width = "100%";
		input.style.marginTop = "6px";

		input.addEventListener("keydown", (event: KeyboardEvent) => {
			// Ignore Enter that confirms an IME composition (e.g. Japanese input)
			if (event.key !== "Enter" || event.isComposing) {
				return;
			}
			event.preventDefault();
			if (event.shiftKey) {
				this.addInput();
			} else {
				this.submit();
			}
		});

		input.focus();
	}

	private async submit() {
		const values = Array.from(
			this.inputsEl.querySelectorAll<HTMLInputElement>("input")
		)
			.map((el) => el.value.trim())
			.filter((value) => value.length > 0);
		const aliases = [...new Set(values)];

		this.close();
		if (aliases.length === 0) {
			return;
		}

		let addedCount = 0;
		await this.app.fileManager.processFrontMatter(this.file, (fm) => {
			const existing = normalizeAliases(fm.aliases);
			const added = aliases.filter((alias) => !existing.includes(alias));
			addedCount = added.length;
			if (added.length > 0) {
				fm.aliases = [...existing, ...added];
			}
		});

		if (addedCount > 0) {
			new Notice(
				addedCount === 1 ? "Added 1 alias" : `Added ${addedCount} aliases`
			);
		} else {
			new Notice("No new aliases (already present)");
		}
	}
}

// Frontmatter `aliases` may be missing, a single string, or a list
function normalizeAliases(value: unknown): string[] {
	if (Array.isArray(value)) {
		return value.filter((v): v is string => typeof v === "string");
	}
	if (typeof value === "string" && value.length > 0) {
		return [value];
	}
	return [];
}
