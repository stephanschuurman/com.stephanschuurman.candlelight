# Changelog

All notable changes to this project are documented here.

## Unreleased
Upcoming items (new devices, fixes, known issues):
- Add more brands

## 0.1.11
- Added a Lun 8-button NEC address 0x00 candle profile.
- Added Tchibo and TEDi NEC address 0x80 candle profiles.
- Added a JUNU/JunoFires NEC address 0x00 candle profile.

## 0.1.10 (build 12) - Test
- Added flow card (for FlinQ LED candles) to link with another app (like Broadlink) to transmit the commands remotely.

## 0.1.9 (build 11) - Released
- Bugfixes for FlinQ LED candles (after test by Danny Focquaert).

## 0.1.8 (build 10) - Test
- Added support for FlinQ LED candles (provided by Danny Focquaert).

## 0.1.7 (build 9) - Released
- Reversed change made 0.1.3 and added optien to swap on/off commands as a setting.
- Added new 13 button generic remote.

## 0.1.6 (build 8) - Released
- Fixed issue with sending IR commands for Action 3 Button (as reported by Rene_de_Ronde). Added flow action card to switch all candles on or off. Fixed image of Anna's Collection 10 button. Fixed bit flip issue in lib IR for adress.

## 0.1.5 (build 7) - Test
- Added support for Action LED candles (3 and 8 button) as reqested by Rene_de_Ronde. Added support for Lumiz lanterns, Anna's Collection (2x) and Lumineo. New driver images and icons for all.

## 0.1.4 (build 6) - Released
- Added support for Action LED candles (10 buttons) as reqested by Rene_de_Ronde.

## 0.1.3 (build 5) - Released
- Fixed swapped on/off commands for Home Deluxe candles (requested by Anders Pedersen).

## 0.1.2 (build 4) - Released
- Added changed tile action to power toggle (onoff capability, requested by Famod).

## 0.1.1 (build 3) - Released
- Added profile for Deluxe Homeart candles.
- Fixed crashes when multiple commands were fired in rapid succession.

## 0.1.0 (build 2) - Released
- Initial Candlelight release with IR control for supported candles and projectors.
- Added timer flow cards (2/4/6/8h) and IR command repetition setting.
- Added support for Homey Pro and optional Homey Bridge as IR satellite.
