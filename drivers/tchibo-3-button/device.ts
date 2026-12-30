import { BaseCandleDevice } from '../../lib/BaseCandleDevice';
import { IR_COMMANDS, CommandSet } from '../../lib/ir-commands';

module.exports = class TchiboThreeButtonDevice extends BaseCandleDevice {
  protected getCommands(): CommandSet {
    return IR_COMMANDS.TCHIBO_3_BUTTON;
  }
};
