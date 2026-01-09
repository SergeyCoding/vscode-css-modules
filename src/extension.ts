"use strict";
import { DocumentFilter, ExtensionContext, languages, workspace } from "vscode";
import { CSSModuleCompletionProvider } from "./CompletionProvider";
import { CSSModuleDefinitionProvider } from "./DefinitionProvider";
import { subscribeToTsConfigChanges } from "./utils/ts-alias";
import { ChannelLog } from "./ChannelLog";
import { ExtensionOptions } from "./options";

export function activate(context: ExtensionContext): void {
  const mode: DocumentFilter[] = [
    { language: "typescriptreact", scheme: "file" },
    { language: "javascriptreact", scheme: "file" },
    { language: "javascript", scheme: "file" },
    { language: "typescript", scheme: "file" },
    { language: "astro", scheme: "file" },
  ];
  const options = ExtensionOptions.getInstance();
  context.subscriptions.push(
    languages.registerCompletionItemProvider(mode, new CSSModuleCompletionProvider(options), ".", '"', "'")
  );
  context.subscriptions.push(languages.registerDefinitionProvider(mode, new CSSModuleDefinitionProvider(options)));

  /**
   * Subscribe to the ts config changes
   */
  context.subscriptions.push(...subscribeToTsConfigChanges());

  context.subscriptions.push(
    workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("cssModules.useAutocomplete")) {
        // const a = workspace.getConfiguration("cssModules").get("useAutocomplete", false);
        // ChannelLog.getChannel().appendLine(`read config: ${a}`);
        options.read();
        ChannelLog.getChannel().appendLine(`options read: ${options}`);
      }
    })
  );
}

export function deactivate(): void {}
