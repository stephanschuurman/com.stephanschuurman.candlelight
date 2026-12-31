import { BaseCandleDevice } from '../../lib/BaseCandleDevice';
import { IR_COMMANDS, CommandSet } from '../../lib/ir-commands';

module.exports = class TediRgbDevice extends BaseCandleDevice {
  protected getCommands(): CommandSet {
    return IR_COMMANDS.TEDI_18_BUTTON;
  }

  async onInit() {
    await super.onInit();

    this.registerCapabilityListener('button.mode',
      () => this.sendCommand('MODE'));
    this.registerCapabilityListener('button.multicolor',
      () => this.sendCommand('MULTICOLOR'));

    const colors = [
      'red', 'green', 'dark_blue', 'white', 'light_green', 'azure_blue',
      'yellow', 'cyan', 'magenta', 'lilac', 'royal_blue', 'pink',
    ];
    for (const color of colors) {
      this.registerCapabilityListener(`button.${color}`,
        () => this.sendCommand(`COLOR_${color.toUpperCase()}`));
    }
  }

  private async sendCommand(commandKey: string): Promise<void> {
    const commands = this.getCommands();
    const commandCode = commands[commandKey as keyof CommandSet];
    if (commandCode === undefined) return;
    await this.ir.sendCommandRawQueued(commandCode, commands.ADDRESS);
  }
};
