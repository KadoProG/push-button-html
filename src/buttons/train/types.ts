import { bell, click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { DoorLook } from './DoorLeaf';
import type { TRAIN_OPTIONS } from './options';
import europe from './skins/europe.module.css';
import local from './skins/local.module.css';
import metro from './skins/metro.module.css';

export type Action = 'open' | 'close';

/** タイプごとに違うところ。ボタンの箱の見た目は、同じクラス名を持つ CSS を差し替える */
export type TrainType = {
  styles: Record<string, string>;
  /** 箱に並ぶボタン。ヨーロッパの電車には「しめる」が無く、自動で閉まる */
  buttons: readonly Action[];
  /** 箱の上の表示 */
  title: string;
  captions: Record<Action, string>;
  /** ボタンの面に、絵ではなく「開」「閉」の文字を入れるか */
  capText: boolean;
  door: DoorLook;
  /** 開け閉めにかかる時間（ミリ秒） */
  doorMs: number;
  /** 開いてから自動で閉まるまでの時間（ミリ秒）。null なら閉まらない */
  autoCloseMs: number | null;
  pressSound: () => void;
  moveSound: (action: Action) => void;
};

export const TYPES: Record<OptionValues<typeof TRAIN_OPTIONS>['type'], TrainType> = {
  // 押せるときだけ、ボタンのまわりの輪が光る
  metro: {
    styles: metro,
    buttons: ['open', 'close'],
    title: 'ドア',
    captions: { open: 'ひらく', close: 'しめる' },
    capText: false,
    door: {
      colors: ['#a7adb1', '#eceef0', '#b6bcc0'],
      band: { y: 196, height: 9, color: '#3aa657' },
      window: { x: 22, y: 38, width: 78, height: 132, radius: 12 },
    },
    doorMs: 1500,
    autoCloseMs: null,
    pressSound: () => {
      click(900, 0.05, 0.7);
      tone(240, 110, 0.06, 0.3);
    },
    moveSound: (action) => {
      const notes = action === 'open' ? [1319, 1047, 1319, 1047] : [1047, 1319, 1047, 1319];
      notes.forEach((note, i) => bell(note, 0.08 + i * 0.24, 0.4));
    },
  },
  // 角ばったランプ入りの押しボタン。空気で動くので、ゆっくり開く
  local: {
    styles: local,
    buttons: ['open', 'close'],
    title: '半自動',
    captions: { open: 'あける', close: 'しめる' },
    capText: true,
    door: {
      colors: ['#d9d1b0', '#efe9cf', '#cfc7a6'],
      band: { y: 178, height: 106, color: '#3f7d5a' },
      window: { x: 28, y: 46, width: 66, height: 96, radius: 7 },
    },
    doorMs: 2200,
    autoCloseMs: null,
    pressSound: () => {
      click(500, 0.06, 0.9);
      tone(160, 70, 0.08, 0.4);
    },
    moveSound: () => {
      tone(380, 380, 0.28, 0.1, 'square');
      // 空気の抜ける音
      click(2600, 0.2, 0.35);
      click(900, 0.2, 0.2);
    },
  },
  // 丸いボタンが1つだけ。開けると、しばらくして警告音とともに閉まる
  europe: {
    styles: europe,
    buttons: ['open'],
    title: 'DOOR',
    captions: { open: 'ひらく', close: 'しめる' },
    capText: false,
    door: {
      colors: ['#b30f28', '#e0223f', '#a80d24'],
      band: { y: 250, height: 8, color: '#f4f4f4' },
      window: { x: 18, y: 30, width: 86, height: 196, radius: 10 },
    },
    doorMs: 1300,
    autoCloseMs: 4500,
    pressSound: () => {
      click(1200, 0.03, 0.5);
      tone(1400, 1400, 0.05, 0.1);
    },
    moveSound: (action) => {
      const beeps = action === 'open' ? 3 : 7;
      const gap = action === 'open' ? 0.18 : 0.14;
      for (let i = 0; i < beeps; i++) tone(1900, 1900, 0.07, 0.1, 'square', i * gap);
    },
  },
};
