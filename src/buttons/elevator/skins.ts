import type { ComponentType } from 'react';
import { bell, click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { ElevatorView } from './ElevatorCar';
import { DotIndicator } from './indicators/DotIndicator';
import { LampIndicator } from './indicators/LampIndicator';
import { LcdIndicator } from './indicators/LcdIndicator';
import type { ELEVATOR_OPTIONS } from './options';
import modern from './skins/modern.module.css';
import retro from './skins/retro.module.css';
import standard from './skins/standard.module.css';

export type IndicatorProps = { view: ElevatorView; floors: readonly number[] };

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type Skin = {
  styles: Record<string, string>;
  Indicator: ComponentType<IndicatorProps>;
  /** 「開」「閉」を、文字ではなく絵で出すか */
  doorIcons: boolean;
  travelMs: number;
  doorMs: number;
  canCancel: boolean;
  pressSound: () => void;
  arriveSound: () => void;
  alarmSound: () => void;
};

type SkinId = OptionValues<typeof ELEVATOR_OPTIONS>['type'];

export const SKINS: Record<SkinId, Skin> = {
  standard: {
    styles: standard,
    Indicator: DotIndicator,
    doorIcons: false,
    travelMs: 800,
    doorMs: 2200,
    canCancel: true,
    pressSound: () => {
      click(1800, 0.03, 0.5);
      tone(1250, 1200, 0.07, 0.1);
    },
    arriveSound: () => {
      bell(988);
      bell(784, 0.28, 1.2);
    },
    alarmSound: () => tone(620, 620, 0.5, 0.18, 'square'),
  },
  // 押し込むと着くまで戻らない機械式。動きも遅い
  retro: {
    styles: retro,
    Indicator: LampIndicator,
    doorIcons: false,
    travelMs: 1300,
    doorMs: 2600,
    canCancel: false,
    pressSound: () => {
      click(600, 0.06, 0.9);
      tone(140, 60, 0.09, 0.5);
    },
    arriveSound: () => bell(2093, 0, 1.8),
    alarmSound: () => tone(280, 280, 0.6, 0.25, 'sawtooth'),
  },
  // 触れるだけで反応するので、沈まない
  modern: {
    styles: modern,
    Indicator: LcdIndicator,
    doorIcons: true,
    travelMs: 600,
    doorMs: 2200,
    canCancel: true,
    pressSound: () => {
      tone(880, 880, 0.09, 0.12);
      tone(1320, 1320, 0.12, 0.08, 'sine', 0.05);
    },
    arriveSound: () => {
      bell(1047, 0, 0.8);
      bell(1319, 0.18, 0.8);
      bell(1568, 0.36, 1.2);
    },
    alarmSound: () => {
      tone(880, 880, 0.14, 0.15, 'triangle');
      tone(880, 880, 0.14, 0.15, 'triangle', 0.22);
    },
  },
};
