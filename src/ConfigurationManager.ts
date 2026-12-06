import * as vscode from "vscode"
import { EventEmitter } from "vscode"

/** @todo Yet to be documented. */
class Configuration {
	manager: ConfigurationManager
	currentValue: string
	/** @todo Yet to be documented. */
	constructor(manager: ConfigurationManager) {
		this.currentValue = ""
		this.manager = manager
	}
}
/** @todo Yet to be documented. */
class SeparatorConfiguration extends Configuration {
	constructor(manager: ConfigurationManager) {
		super(manager)
	}
}
/** @todo Yet to be documented. */
export class BaseConfigurationManager extends EventEmitter<string> {
	configurations: Map<string, Configuration>
	// context: vscode.ExtensionContext
	/** @todo Yet to be documented. */
	constructor(context: vscode.ExtensionContext) {
		super()
		this.configurations = new Map()
		// this.context = context
		vscode.workspace.onDidChangeConfiguration(
			(event) => {
				if (!event.affectsConfiguration("spaceCamel")) return
				for (const entry of this.configurations) {
					const [key, configuration] = entry
					configuration.currentValue
				}
				// this.updateTextEditorDecorationType(vscode.workspace.getConfiguration("spaceCamel").get("separator") ?? " ")
				// this.updateTextEditorDecorationType(vscode.workspace.getConfiguration("spaceCamel").get("preset") ?? "default")
				// if (this.activeEditor) this.triggerUpdateDecorations()
			},
			null,
			context.subscriptions
		)
	}
	/** @todo Yet to be documented. */
	registerConfiguration(key: string, configuration: Configuration) {
		this.configurations.set(key, configuration)
	}
}
// TODO: maybe use whatever I did for Map type safety in classicborne-server-protocol https://github.com/BunnyNabbit/classicborne-server-protocol/blob/dd20ac56a368eddad30b9af469aba5032e9824c5/class/ExtensionManager.mjs#L7-L12
type configurations = {
	separator: SeparatorConfiguration
}
// /** @todo Yet to be documented. */
// class NewExtensionManager extends Map<keyof configurations, Configuration> {
// 	/** */
// 	get<K = keyof configurations>(key: string): configurations[K] {
// 		const extensionInstance = super.get("separator")
// 		if (typeof extensionInstance === "undefined") throw new Error(`Extension "${key}" is not loaded.`)
// 		return extensionInstance as configurations[K]
// 	}
// }
// const extensionManager = new NewExtensionManager()
// extensionManager.get("separator").manager

export class ConfigurationManager extends BaseConfigurationManager {
	/**@todo Yet to be documented.
	 *
	 * @todo Value types could probably be better. Not sure how I did it for classicborne-server-protocol: https://github.com/BunnyNabbit/classicborne-server-protocol/blob/dd20ac56a368eddad30b9af469aba5032e9824c5/class/ExtensionManager.mjs#L7-L12
	 */
	declare configurations: Map<keyof configurations, Configuration>
	constructor(context: vscode.ExtensionContext) {
		super(context)
		this.registerConfiguration("separator", new SeparatorConfiguration(this))
	}
}
// @ts-expect-error
const a = new ConfigurationManager("fart")
a.configurations.set("separator", new SeparatorConfiguration(a))
a.configurations.get("separator")?.currentValue

export default ConfigurationManager
