/**
 * IR Command codes for various LED candle brands
 * All brands use NEC protocol with address 0x00 unless specified otherwise
 */

export interface CommandSet {
  ADDRESS?: number;
  ON: number;
  OFF: number;
  TIMER_2H?: number;
  TIMER_4H?: number;
  TIMER_6H?: number;
  TIMER_8H?: number;
  TIMER?: number;
  MODE_CANDLE?: number;
  MODE_LIGHT?: number;
  MODE_1?: number;
  MODE_2?: number;
  MODE_3?: number;
  MODE_4?: number;
  MODE_5?: number;
  MODE_6?: number;
  MODE_7?: number;
  MODE_8?: number;
  MODE?: number;
  MULTICOLOR?: number;
  COLOR_RED?: number;
  COLOR_GREEN?: number;
  COLOR_DARK_BLUE?: number;
  COLOR_WHITE?: number;
  COLOR_LIGHT_GREEN?: number;
  COLOR_AZURE_BLUE?: number;
  COLOR_YELLOW?: number;
  COLOR_CYAN?: number;
  COLOR_MAGENTA?: number;
  COLOR_LILAC?: number;
  COLOR_ROYAL_BLUE?: number;
  COLOR_PINK?: number;
  DIM_DOWN?: number;
  DIM_UP?: number;
}

/**
 * Centralized IR command codes for all supported candle brands
 */
export const IR_COMMANDS = {
  /**
   * Tchibo - 3 Button, 4 LED real-wax candles
   * Protocol: NEC, Address: 0x80
   */
  TCHIBO_3_BUTTON: {
    ADDRESS: 0x80,
    ON: 0x1A,
    OFF: 0x02,
    TIMER_6H: 0x05,
  } as const,

  /**
   * TEDi - 18 Button RGB LED real-wax candles
   * Protocol: NEC, Address: 0x80
   */
  TEDI_18_BUTTON: {
    ADDRESS: 0x80,
    ON: 0x12,
    OFF: 0x1A,
    TIMER_4H: 0x01,
    TIMER_8H: 0x02,
    MODE: 0x1E,
    MULTICOLOR: 0x03,
    COLOR_RED: 0x04,
    COLOR_GREEN: 0x05,
    COLOR_DARK_BLUE: 0x06,
    COLOR_WHITE: 0x07,
    COLOR_LIGHT_GREEN: 0x08,
    COLOR_AZURE_BLUE: 0x09,
    COLOR_YELLOW: 0x0A,
    COLOR_CYAN: 0x1B,
    COLOR_MAGENTA: 0x1F,
    COLOR_LILAC: 0x0C,
    COLOR_ROYAL_BLUE: 0x0D,
    COLOR_PINK: 0x0E,
  } as const,
  /**
   * HEMA rechargeable LED tealights
   * Manufacturer: Taizhou Sparkle Lights Co., Ltd - BAT-LEDS01
   * Protocol: NEC, Address: 0x00
   */
  HEMA: {
    ON: 0x45,
    OFF: 0x47,
    TIMER_2H: 0x44,
    TIMER_4H: 0x43,
    TIMER_6H: 0x07,
    TIMER_8H: 0x09,
  } as const,

  /**
   * Deluxe Homeart - Real Flame LED Candle
   * Protocol: NEC, Address: 0x00
   * Note: Timer commands may need to be preceded by ON command (0x5E)
   */
  DELUXE: {
    ON: 0x5E,
    OFF: 0x0C,
    TIMER_2H: 0x46,
    TIMER_4H: 0x40,
    TIMER_6H: 0x15,
    TIMER_8H: 0x19,
  } as const,

  /**
   * Action - 10 Button Remote
   * Protocol: NEC, Address: 0x00
   */
  ACTION_10_BUTTON: {
    ON: 0x00,
    OFF: 0x02,
    TIMER_2H: 0x04,
    TIMER_4H: 0x06,
    TIMER_6H: 0x08,
    TIMER_8H: 0x0A,
    MODE_CANDLE: 0x0C,
    MODE_LIGHT: 0x0E,
    DIM_DOWN: 0x10,
    DIM_UP: 0x12,
  } as const,

  /**
   * Lun - 8 Button Remote
   * Nordic Season Products AS, Norway
   * Protocol: NEC, Address: 0x00
   * ON and OFF are confirmed. The 4h and 8h timer assignments
   * match the candidate codes reported for this remote.
   */
  LUN_8_BUTTON: {
    ON: 0x12,
    OFF: 0x1E,
    TIMER_4H: 0x06,
    TIMER_8H: 0x0A,
  } as const,

  /**
   * Lumiz Lantern
   * Protocol: NEC, Address: 0x00
   */
  LUMIZ_LANTERN: {
    ON: 0x01,
    OFF: 0x00,
    DIM_DOWN: 0x0D,
    DIM_UP: 0x16,
  } as const,

  /**
   * Action - 3 Button Remote
   * Protocol: NEC, Address: 0x00
   */
  ACTION_3_BUTTON: {
    ON: 0x46,
    OFF: 0x15,
    TIMER_6H: 0x18,
  } as const,

  /**
   * Lumineo - 3 Button Remote
   * Sold at Albert Heijn
   * Protocol: NEC, Address: 0x00
   */
  LUMINEO_3_BUTTON: {
    ON: 0x39,
    OFF: 0x09,
    TIMER_6H: 0x18,
  } as const,

  /**
   * Action - 8 Button Remote
   * Protocol: NEC, Address: 0x00
   */
  ACTION_8_BUTTON: {
    ON: 0x45,
    OFF: 0x47,
  } as const,

  /**
   * Generic - 13 Button Remote
   * Protocol: NEC, Address: 0x00
   */
  GENERIC_13_BUTTON: {
    ON: 0x45,
    OFF: 0x47,
    TIMER: 0x46,
    MODE_1: 0x44,
    MODE_2: 0x43,
    MODE_3: 0x07,
    MODE_4: 0x09,
    MODE_5: 0x16,
    MODE_6: 0x0D,
    MODE_7: 0x0C,
    MODE_8: 0x5E,
    DIM_DOWN: 0x08,
    DIM_UP: 0x5A,
  } as const,

  /**
   * Anna's Collection - 2 Button, Silver Remote
   * Protocol: NEC, Address: 0x00
   */
  ANNA_2_BUTTON: {
    ON: 0x01,
    OFF: 0x09,
  } as const,

  /**
   * JUNO (JUNOfires) - 3 Button
   * Protocol: NEC, Address: 0x00
   */
  JUNO_3_BUTTON: {
    ON: 0x01,
    OFF: 0x05,
  } as const,

  /**
   * Anna's Collection - 10 Button, Black Remote
   * Protocol: NEC, Address: 0x00
   */
  ANNA_10_BUTTON: {
    ON: 0x00,
    OFF: 0x02,
    DIM_DOWN: 0x10,
    DIM_UP: 0x12,
  } as const,
} as const;

/**
 * Type helper to get all available timer durations for a command set
 */
export type TimerDuration = '2h' | '4h' | '6h' | '8h';

/**
 * Type helper for command set keys
 */
export type CommandSetKey = keyof typeof IR_COMMANDS;
