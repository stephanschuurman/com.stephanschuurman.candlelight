import Homey from 'homey';

module.exports = class TchiboThreeButtonDriver extends Homey.Driver {
  async onInit() {
    this.log(`[${this.constructor.name}] has been initialized`);

    this.homey.flow.getActionCard('tchibo-3-button_on')
      .registerRunListener(async (args) => args.device.triggerCapabilityListener('button.on', true));
    this.homey.flow.getActionCard('tchibo-3-button_off')
      .registerRunListener(async (args) => args.device.triggerCapabilityListener('button.off', true));
    this.homey.flow.getActionCard('tchibo-3-button_timer')
      .registerRunListener(async (args) => args.device.triggerCapabilityListener('button.6h', true));
  }
};
