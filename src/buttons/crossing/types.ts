import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { CROSSING_OPTIONS } from './options';
import latest from './skins/latest.module.css';
import retro from './skins/retro.module.css';
import standard from './skins/standard.module.css';
import type { SignalKind } from './TrafficLight';

/** idle: 押されるのを待つ → waiting: 青になるのを待つ → go: 青 → blink: 点滅 → idle */
export type Phase = 'idle' | 'waiting' | 'go' | 'blink';

/** タイプごとに違うところ。箱の見た目は、同じクラス名を持つ CSS を差し替える */
export type CrossingType = {
  styles: Record<string, string>;
  signal: SignalKind;
  title: string;
  /** 箱の表示窓に出す文字 */
  display: Record<Phase, string>;
  /** ボタンの面に書く文字 */
  capText: string;
  pressSound: () => void;
  /** 青の間、くり返し鳴る音 */
  walkSound: () => void;
};

const cuckoo = () => {
  tone(784, 784, 0.16, 0.2);
  tone(622, 622, 0.32, 0.2, 'sine', 0.22);
};

const piyo = () => {
  tone(2100, 2900, 0.07, 0.16);
  tone(2100, 2900, 0.07, 0.16, 'sine', 0.14);
};

export const TYPES: Record<OptionValues<typeof CROSSING_OPTIONS>['type'], CrossingType> = {
  standard: {
    styles: standard,
    signal: 'led',
    title: '歩行者用押ボタン',
    display: { idle: 'おしてください', waiting: 'おまちください', go: '', blink: '' },
    capText: '',
    pressSound: () => {
      click(800, 0.05, 0.8);
      tone(180, 80, 0.07, 0.4);
    },
    walkSound: cuckoo,
  },
  // 面全体が光って人の形が白く抜ける電球の信号と、小さな赤いボタン。表示窓は「おまちください」が灯るだけ
  retro: {
    styles: retro,
    signal: 'bulb',
    title: '押ボタン式',
    display: {
      idle: 'おまちください',
      waiting: 'おまちください',
      go: 'おまちください',
      blink: 'おまちください',
    },
    capText: '',
    pressSound: () => {
      click(500, 0.06, 0.9);
      tone(140, 60, 0.09, 0.5);
    },
    walkSound: piyo,
  },
  // 触れるだけで反応する。信号の横に、残り時間の目盛りが出る
  latest: {
    styles: latest,
    signal: 'count',
    title: 'タッチ式スイッチ',
    display: { idle: 'ふれてください', waiting: 'おまちください', go: '', blink: '' },
    capText: 'タッチ',
    pressSound: () => {
      tone(1320, 1320, 0.08, 0.14);
      tone(1760, 1760, 0.1, 0.1, 'sine', 0.06);
    },
    walkSound: cuckoo,
  },
};
