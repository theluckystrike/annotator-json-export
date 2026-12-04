import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type AnnotatorJsonExportPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class AnnotatorJsonExportSettingTab extends PluginSettingTab {
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], private owner: AnnotatorJsonExportPlugin) { super(app, owner); }
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{ name: 'Local export', desc: 'Export creates new files at the vault root. Source notes stay unchanged. Select rows in the preview before export.' },
			{
				name: 'Pro catalog value',
				visible: () => !this.owner.pro || proNoticeKind(this.owner.pro) === 'pitch',
				render: (setting: Setting) => {
					setting.settingEl.empty();
					renderProValueCard(setting.settingEl, {
						pluginId: 'annotator-json-export',
						surface: 'settings',
						detail: PRO_UI.proSummary,
						proFeatures: [
							'Export annotations from an entire vault folder in one batch',
							'Save dated local archive copies alongside your root JSON export',
							'Generate a Markdown error report for skipped or malformed annotations',
						],
					});
				},
			},
			...(this.owner.pro ? sponsorsSettingItems(this.owner.pro, PRO_UI) : []),
		];
	}
}
