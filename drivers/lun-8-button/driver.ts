import Homey from 'homey';

module.exports = class LunEightButtonDriver extends Homey.Driver {
  async onInit() {
    this.log(`[${this.constructor.name}] has been initialized`);

    this.homey.flow.getActionCard('lun-8-button_on')
      .registerRunListener(async (args) => {
        await args.device.triggerCapabilityListener('button.on', true);
      });

    this.homey.flow.getActionCard('lun-8-button_off')
      .registerRunListener(async (args) => {
        await args.device.triggerCapabilityListener('button.off', true);
      });

    this.homey.flow.getActionCard('lun-8-button_timer')
      .registerRunListener(async (args) => {
        await args.device.triggerCapabilityListener(`button.${args.timer_cmd}`, true);
      });
  }

  async onPairListDevices() {
    return [];
  }
};
