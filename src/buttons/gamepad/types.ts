import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { GAMEPAD_OPTIONS } from './options';
import arcade from './skins/arcade.module.css';
import modern from './skins/modern.module.css';
import retro from './skins/retro.module.css';

export type Key = {
  /** ボタンに書く文字。入力の表示と履歴にも使う */
  label: string;
  /** 読み上げ用の名前 */
  name: string;
  color?: string;
  /** ひし形に並べるときの位置 */
  place?: 'top' | 'left' | 'right' | 'bottom';
};

/** 十字キー。上・左・右・下の順 */
export const DIRECTIONS: readonly Key[] = [
  { label: '↑', name: '上', place: 'top' },
  { label: '←', name: '左', place: 'left' },
  { label: '→', name: '右', place: 'right' },
  { label: '↓', name: '下', place: 'bottom' },
];

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type GamepadType = {
  styles: Record<string, string>;
  hasDpad: boolean;
  /** まんなかの小さいボタン */
  menu: readonly Key[];
  /** 右手で押すボタン */
  face: readonly Key[];
  /** 十字キーとまんなかのボタンの音 */
  softSound: (index: number) => void;
  /** 右手のボタンの音 */
  faceSound: (index: number) => void;
};

const blip = (frequency: number) => tone(frequency, frequency, 0.06, 0.1, 'square');

export const TYPES: Record<OptionValues<typeof GAMEPAD_OPTIONS>['type'], GamepadType> = {
  // えんじ色の本体に金色の板。音は、ピコピコした電子音
  retro: {
    styles: retro,
    hasDpad: true,
    menu: [
      { label: 'SELECT', name: 'セレクト' },
      { label: 'START', name: 'スタート' },
    ],
    face: [
      { label: 'B', name: 'B' },
      { label: 'A', name: 'A' },
    ],
    softSound: (i) => blip(330 + i * 55),
    faceSound: (i) => blip(660 + i * 220),
  },
  // 握る形の本体に、色ちがいの4つのボタン
  modern: {
    styles: modern,
    hasDpad: true,
    menu: [
      { label: '−', name: 'マイナス' },
      { label: '＋', name: 'プラス' },
    ],
    face: [
      { label: 'Y', name: 'Y', color: '#f2c94c', place: 'top' },
      { label: 'X', name: 'X', color: '#4aa8ff', place: 'left' },
      { label: 'B', name: 'B', color: '#ff5a4d', place: 'right' },
      { label: 'A', name: 'A', color: '#4cd17c', place: 'bottom' },
    ],
    softSound: () => {
      click(1600, 0.02, 0.4);
      tone(240, 150, 0.03, 0.12);
    },
    faceSound: () => {
      click(2000, 0.025, 0.5);
      tone(280, 140, 0.035, 0.18);
    },
  },
  // 大きな丸いボタンが6つ。押すと、中のスイッチがカチッと鳴る
  arcade: {
    styles: arcade,
    hasDpad: false,
    menu: [{ label: 'START', name: 'スタート' }],
    face: [
      { label: 'A', name: 'A', color: '#ff4a3d' },
      { label: 'B', name: 'B', color: '#ffd21f' },
      { label: 'C', name: 'C', color: '#3ddc84' },
      { label: 'D', name: 'D', color: '#4aa8ff' },
      { label: 'E', name: 'E', color: '#ffffff' },
      { label: 'F', name: 'F', color: '#ff7ad9' },
    ],
    softSound: () => {
      click(2500, 0.02, 0.6);
      tone(300, 200, 0.03, 0.15);
    },
    faceSound: () => {
      click(2600, 0.02, 0.9);
      click(900, 0.035, 0.6);
      tone(170, 90, 0.05, 0.25);
    },
  },
};

/** 上上下下左右左右BA */
export const SECRET = ['↑', '↑', '↓', '↓', '←', '→', '←', '→', 'B', 'A'];
