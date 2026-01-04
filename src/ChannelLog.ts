import { OutputChannel, window } from "vscode";

export class ChannelLog {
  private static outputChannel: OutputChannel;

  static getChannel(): OutputChannel {
    if (!this.outputChannel) {
      this.outputChannel = window.createOutputChannel("my-vscode-css-modules");
    }
    return this.outputChannel;
  }
}
