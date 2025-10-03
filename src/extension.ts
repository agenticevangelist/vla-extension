try {
	require("module-alias/register");
} catch (e) {
	console.log("module-alias import error !");
}
import * as vscode from "vscode";
import { EXTENSION_CONSTANT } from "constant";
import { LeftPanelWebview } from "providers/left-webview-provider";

export function activate(context: vscode.ExtensionContext) {
	console.log('Vibe Learning extension is now active!');

	// Register start lesson command
	let startLessonCommand = vscode.commands.registerCommand(
		"vibe-learning.startLesson",
		() => {
			vscode.window.showInformationMessage(
				"Welcome to Vibe Learning! Open the Vibe Learning panel to get started."
			);
		}
	);
	context.subscriptions.push(startLessonCommand);

	// Register continue lesson command
	let continueLessonCommand = vscode.commands.registerCommand(
		"vibe-learning.continueLesson",
		() => {
			vscode.window.showInformationMessage(
				"Continue your learning journey in the Vibe Learning panel!"
			);
		}
	);
	context.subscriptions.push(continueLessonCommand);

	// Register webview panel
	const leftPanelWebViewProvider = new LeftPanelWebview(context?.extensionUri, context);
	let view = vscode.window.registerWebviewViewProvider(
		EXTENSION_CONSTANT.LEFT_PANEL_WEBVIEW_ID,
		leftPanelWebViewProvider,
	);
	context.subscriptions.push(view);

	// Welcome message on first install
	const hasShownWelcome = context.globalState.get('vibelearning.hasShownWelcome', false);
	if (!hasShownWelcome) {
		vscode.window.showInformationMessage(
			'🎉 Welcome to Vibe Learning! Start your programming journey today.',
			'Open Vibe Learning'
		).then(selection => {
			if (selection === 'Open Vibe Learning') {
				vscode.commands.executeCommand('vibe-learning.startLesson');
			}
		});
		context.globalState.update('vibelearning.hasShownWelcome', true);
	}
};

// this method is called when your extension is deactivated
export function deactivate() {}
