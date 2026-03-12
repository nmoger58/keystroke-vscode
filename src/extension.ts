import * as vscode from 'vscode';

let keystrokeCount = 0;

export function activate(context: vscode.ExtensionContext) {
    // Status bar item to display count
    const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right);
    statusBar.text = `Keystrokes: ${keystrokeCount}`;
    statusBar.command = 'keystrokeCounter.reset';
    statusBar.show();
    context.subscriptions.push(statusBar);

    // Track changes across all editors
    const disposable = vscode.workspace.onDidChangeTextDocument(event => {
        if (event.contentChanges.length > 0) {
            event.contentChanges.forEach(change => {
                const added = change.text.length;
                const removed = change.rangeLength;
                keystrokeCount += added + removed;  // Count both inserts and deletes
                statusBar.text = `Keystrokes: ${keystrokeCount}`;
            });
        }
    });
    context.subscriptions.push(disposable);

    // Reset command
    context.subscriptions.push(vscode.commands.registerCommand('keystrokeCounter.reset', () => {
        keystrokeCount = 0;
        statusBar.text = `Keystrokes: 0`;
    }));
}

export function deactivate() {}
