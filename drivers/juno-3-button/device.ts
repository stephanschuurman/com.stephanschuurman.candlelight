import { BaseCandleDevice } from '../../lib/BaseCandleDevice';
import { IR_COMMANDS, CommandSet } from '../../lib/ir-commands';

/**
 * JUNO (JUNOfires) - 2 Button Remote device
 */
module.exports = class JunoThreeButtonDevice extends BaseCandleDevice {

  /**
   * Get the IR command set for the JUNO 3-button remote
   */
  protected getCommands(): CommandSet {
    return IR_COMMANDS.JUNO_3_BUTTON;
  }

};
