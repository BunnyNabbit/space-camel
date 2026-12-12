import * as vscode from "vscode"
import { regularExpression } from "./regex"

class SpaceCamel {
	context: vscode.ExtensionContext
	spaceDecorationType: vscode.TextEditorDecorationType
	/** I am managed by {@link triggerUpdateDecorations} to debounce updates when the user is typing in the editor. */
	refreshDelayTimeout: any
	activeEditor: vscode.TextEditor | undefined
	/** @todo Yet to be documented. */
	constructor(context: vscode.ExtensionContext) {
		this.context = context
		this.spaceDecorationType = this.updateTextEditorDecorationType(vscode.workspace.getConfiguration("spaceCamel").get("separator") ?? " ")
		this.refreshDelayTimeout = undefined
		this.activeEditor = vscode.window.activeTextEditor
		if (this.activeEditor) this.triggerUpdateDecorations()
		vscode.window.onDidChangeActiveTextEditor(
			(editor) => {
				this.activeEditor = editor
				if (editor) this.triggerUpdateDecorations()
			},
			null,
			context.subscriptions
		)
		vscode.workspace.onDidChangeTextDocument(
			(event) => {
				if (this.activeEditor && event.document === this.activeEditor.document) this.triggerUpdateDecorations(true)
			},
			null,
			context.subscriptions
		)
		vscode.workspace.onDidChangeConfiguration(
			(event) => {
				this.updateTextEditorDecorationType(vscode.workspace.getConfiguration("spaceCamel").get("separator") ?? " ")
				if (this.activeEditor) this.triggerUpdateDecorations()
			},
			null,
			context.subscriptions
		)
	}
	/** @todo Yet to be documented. */
	updateTextEditorDecorationType(separator: string) {
		if (this.spaceDecorationType) {
			this.spaceDecorationType.dispose()
		}
		const decorationType = vscode.window.createTextEditorDecorationType({
			before: {
				contentText: separator,
			},
		})
		this.spaceDecorationType = decorationType
		return decorationType
	}
	/** Updates editor decorations (the virtual spaces) for the focused editor window. */
	updateDecorations() {
		if (!this.activeEditor) return
		const text = this.activeEditor.document.getText()
		const spaces: vscode.DecorationOptions[] = []
		let match
		while ((match = SpaceCamel.regularExpression.exec(text))) {
			const startPos = this.activeEditor.document.positionAt(match.index)
			const endPos = this.activeEditor.document.positionAt(match.index + match[0].length)
			const decoration: vscode.DecorationOptions = { range: new vscode.Range(startPos, endPos) }
			spaces.push(decoration)
		}
		this.activeEditor.setDecorations(this.spaceDecorationType, spaces)
	}
	/** Throttled call to {@link updateDecorations}. I may be called as many times, only finally calling {@link updateDecorations} after I haven't been called for 500 milliseconds. Or if {@link throttle} is false, calls {@link updateDecorations} right away, clearing {@link refreshDelayTimeout}.*/
	triggerUpdateDecorations(throttle = false) {
		if (this.refreshDelayTimeout) {
			clearTimeout(this.refreshDelayTimeout)
			this.refreshDelayTimeout = undefined
		}
		if (throttle) {
			this.refreshDelayTimeout = setTimeout(() => {
				this.updateDecorations()
			}, 500)
		} else {
			this.updateDecorations()
		}
	}
	/** I'm a regular expression to match capital letters, provided zhey are placed after any letter. */
	static regularExpression = regularExpression
}

export function activate(context: vscode.ExtensionContext) {
	new SpaceCamel(context)
}

export function deactivate() {}
