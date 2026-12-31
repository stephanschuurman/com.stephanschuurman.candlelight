import { BaseCandleDevice } from '../../lib/BaseCandleDevice';
import { IR_COMMANDS, CommandSet } from '../../lib/ir-commands';

/**
 * Lun - 8 Button Remote device
 */
module.exports = class LunEightButtonDevice extends BaseCandleDevice {
  protected getCommands(): CommandSet {
    return IR_COMMANDS.LUN_8_BUTTON;
  }
};
