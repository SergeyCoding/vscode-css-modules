import { OutputChannel, window } from "vscode";

export class ChannelLog {
  private static outputChannel: OutputChannel;

  static getChannel(): OutputChannel {
    if (!this.outputChannel) {
      this.outputChannel = window.createOutputChannel("vscode-css-modules-fix");
    }
    return this.outputChannel;
  }
}
