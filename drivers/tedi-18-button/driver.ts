import Homey from 'homey';

module.exports = class TediRgbDriver extends Homey.Driver {
  async onInit() {
    this.log(`[${this.constructor.name}] has been initialized`);

    for (const capability of [
      'on', 'off', '4h', '8h', 'mode', 'multicolor',
      'red', 'green', 'dark_blue', 'white', 'light_green', 'azure_blue',
      'yellow', 'cyan', 'magenta', 'lilac', 'royal_blue', 'pink',
    ]) {
      this.homey.flow.getActionCard(`tedi-18-button_${capability}`)
        .registerRunListener(async (args) => {
          await args.device.triggerCapabilityListener(`button.${capability}`, true);
        });
    }
  }
};
