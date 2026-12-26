import { bell, click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { BUS_OPTIONS } from './options';
import latest from './skins/latest.module.css';
import retro from './skins/retro.module.css';
import standard from './skins/standard.module.css';

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type BusType = {
  styles: Record<string, string>;
  /** 押すと灯るランプの文字 */
  lampText: string;
  /** 案内の文。1行ずつ */
  note: readonly string[];
  /** 案内を、ボタンの面に書くか。昭和のバスはボタンが小さいので、横の板に書く */
  noteOnButton: boolean;
  pressSound: () => void;
  /** 「とまります」が灯るときの音 */
  stopSound: () => void;
};

export const TYPES: Record<OptionValues<typeof BUS_OPTIONS>['type'], BusType> = {
  standard: {
    styles: standard,
    lampText: 'とまります',
    note: ['お降りの方は', 'このボタンを', '押してください'],
    noteOnButton: true,
    pressSound: () => {
      click(700, 0.05, 0.8);
      tone(200, 80, 0.07, 0.4);
    },
    stopSound: () => {
      bell(1319, 0.06, 0.7);
      bell(1047, 0.42, 1.4);
    },
  },
  // 小さな赤いボタンと、紫色に灯るランプ。チャイムではなくブザーが鳴る
  retro: {
    styles: retro,
    lampText: 'つぎ とまります',
    note: ['お降りの方は', 'このボタンを', '押して下さい'],
    noteOnButton: false,
    pressSound: () => {
      click(500, 0.06, 0.9);
      tone(150, 60, 0.09, 0.5);
    },
    stopSound: () => tone(410, 400, 0.9, 0.16, 'sawtooth', 0.05),
  },
  // 黄色い枠で目立たせた、大きなボタン
  latest: {
    styles: latest,
    lampText: 'とまります',
    note: ['STOP', '降車ボタン'],
    noteOnButton: true,
    pressSound: () => {
      click(1200, 0.03, 0.6);
      tone(260, 120, 0.05, 0.3);
    },
    stopSound: () => {
      bell(1568, 0.05, 0.5);
      bell(1319, 0.3, 1.3);
    },
  },
};
