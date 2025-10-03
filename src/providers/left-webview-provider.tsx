import { WebviewViewProvider, WebviewView, Webview, Uri, EventEmitter, window, ExtensionContext } from "vscode";
import { Utils } from "utils";
import LeftPanel from 'components/LeftPanel';
import * as ReactDOMServer from "react-dom/server";
import { UserProgress } from '../types/lesson';
import * as React from 'react';

export class LeftPanelWebview implements WebviewViewProvider {
	constructor(
		private readonly extensionPath: Uri,
		private readonly context: ExtensionContext,
		private _view: any = null
	) { }
	private onDidChangeTreeData: EventEmitter<any | undefined | null | void> = new EventEmitter<any | undefined | null | void>();

	refresh(context: any): void {
		this.onDidChangeTreeData.fire(null);
		this._view.webview.html = this._getHtmlForWebview(this._view?.webview);
	}

	private getUserProgress(): UserProgress {
		const defaultProgress: UserProgress = {
			currentLessonId: null,
			currentStepIndex: 0,
			completedLessons: [],
			lessonProgress: {}
		};
		return this.context.globalState.get('vibelearning.userProgress', defaultProgress);
	}

	private async saveUserProgress(progress: UserProgress): Promise<void> {
		await this.context.globalState.update('vibelearning.userProgress', progress);
	}

	//called when a view first becomes visible
	resolveWebviewView(webviewView: WebviewView): void | Thenable<void> {
		webviewView.webview.options = {
			enableScripts: true,
			localResourceRoots: [this.extensionPath],
		};
		webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
		this._view = webviewView;
		this.activateMessageListener();
	}

	private activateMessageListener() {
		this._view.webview.onDidReceiveMessage(async (message) => {
			switch (message.action) {
				case 'SHOW_WARNING_LOG':
					window.showWarningMessage(message.data.message);
					break;
				case 'START_LESSON':
					await this.handleStartLesson(message.data.lessonId);
					break;
				case 'UPDATE_PROGRESS':
					await this.handleUpdateProgress(message.data.lessonId, message.data.stepIndex);
					break;
				case 'COMPLETE_LESSON':
					await this.handleCompleteLesson(message.data.lessonId);
					break;
				case 'CONTINUE_LESSON':
					window.showInformationMessage('Continuing your lesson...');
					break;
				default:
					break;
			}
		});
	}

	private async handleStartLesson(lessonId: string): Promise<void> {
		const progress = this.getUserProgress();
		progress.currentLessonId = lessonId;
		progress.currentStepIndex = 0;
		
		if (!progress.lessonProgress[lessonId]) {
			progress.lessonProgress[lessonId] = {
				completedSteps: 0,
				totalSteps: 5, // You can get this from LESSONS data
				lastAccessedDate: new Date().toISOString()
			};
		}
		
		await this.saveUserProgress(progress);
		window.showInformationMessage(`Started lesson: ${lessonId}`);
	}

	private async handleUpdateProgress(lessonId: string, stepIndex: number): Promise<void> {
		const progress = this.getUserProgress();
		progress.currentStepIndex = stepIndex;
		
		if (progress.lessonProgress[lessonId]) {
			progress.lessonProgress[lessonId].completedSteps = stepIndex + 1;
			progress.lessonProgress[lessonId].lastAccessedDate = new Date().toISOString();
		}
		
		await this.saveUserProgress(progress);
	}

	private async handleCompleteLesson(lessonId: string): Promise<void> {
		const progress = this.getUserProgress();
		
		if (!progress.completedLessons.includes(lessonId)) {
			progress.completedLessons.push(lessonId);
		}
		
		progress.currentLessonId = null;
		progress.currentStepIndex = 0;
		
		await this.saveUserProgress(progress);
		window.showInformationMessage('🎉 Congratulations! Lesson completed!');
		
		// Refresh the view to show welcome screen
		this.refresh(null);
	}

	private _getHtmlForWebview(webview: Webview) {
		// Get the local path to main script run in the webview, then convert it to a uri we can use in the webview.
		// Script to handle user action
		const scriptUri = webview.asWebviewUri(
			Uri.joinPath(this.extensionPath, "script", "left-webview-provider.js")
		);
		const constantUri = webview.asWebviewUri(
			Uri.joinPath(this.extensionPath, "script", "constant.js")
		);
		// CSS file to handle styling
		const styleUri = webview.asWebviewUri(
			Uri.joinPath(this.extensionPath, "script", "left-webview-provider.css")
		);

		//vscode-icon file from codicon lib
		const codiconsUri = webview.asWebviewUri(
			Uri.joinPath(this.extensionPath, "script", "codicon.css")
		);

		// Use a nonce to only allow a specific script to be run.
		const nonce = Utils.getNonce();

		// Get user progress
		const userProgress = this.getUserProgress();

		return `<html>
                <head>
                    <meta charSet="utf-8"/>
                    <meta http-equiv="Content-Security-Policy" 
                            content="default-src 'none';
                            img-src vscode-resource: https:;
                            font-src ${webview.cspSource};
                            style-src ${webview.cspSource} 'unsafe-inline';
                            script-src 'nonce-${nonce}'
							
							;">             

                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <link href="${codiconsUri}" rel="stylesheet" />
                    <link href="${styleUri}" rel="stylesheet">

                </head>
                <body>
				
                    ${ReactDOMServer.renderToString((
			<LeftPanel userProgress={userProgress}></LeftPanel>
		))
			}
					<script nonce="${nonce}" type="text/javascript" src="${constantUri}"></script>
					<script nonce="${nonce}" src="${scriptUri}"></script>
				</body>
            </html>`;
	}
}
