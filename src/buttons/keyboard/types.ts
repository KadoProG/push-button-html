import { bell, click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { KEYBOARD_OPTIONS } from './options';
import laptop from './skins/laptop.module.css';
import mechanical from './skins/mechanical.module.css';
import typewriter from './skins/typewriter.module.css';

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type KeyboardType = {
  styles: Record<string, string>;
  /** Enter キーに書く文字 */
  enterLabel: string;
  /** Enter を押したときのひとこと */
  enterMessage: string;
  /** big は、スペースや Enter のような大きいキー */
  downSound: (big: boolean, enter: boolean) => void;
  upSound: (big: boolean) => void;
};

export const TYPES: Record<OptionValues<typeof KEYBOARD_OPTIONS>['type'], KeyboardType> = {
  mechanical: {
    styles: mechanical,
    enterLabel: 'Enter',
    enterMessage: 'ッターン！',
    // 同じ音が続かないよう、小さいキーは打つたびに少しだけ高さを変える
    downSound: (big) => {
      click(big ? 1100 : 2300 + Math.random() * 500, 0.045, 0.9);
      tone(big ? 130 : 210, 70, 0.05, 0.3);
    },
    upSound: (big) => click(big ? 1900 : 3600, 0.025, 0.35),
  },
  // 活字が紙を叩く音。改行すると、ベルが鳴る
  typewriter: {
    styles: typewriter,
    enterLabel: '改行',
    enterMessage: 'チーン！ 行を送りました',
    downSound: (big, enter) => {
      if (enter) {
        click(700, 0.25, 0.5);
        bell(2200, 0.12, 1.4);
        return;
      }
      click(big ? 500 : 1400 + Math.random() * 300, 0.035, 1);
      tone(big ? 110 : 190, 80, 0.06, 0.5);
    },
    upSound: () => click(2600, 0.02, 0.25),
  },
  // 浅くて静かなキー
  laptop: {
    styles: laptop,
    enterLabel: 'return',
    enterMessage: 'そっと確定しました',
    downSound: (big) => {
      click(big ? 1800 : 3000 + Math.random() * 400, 0.018, 0.3);
      tone(big ? 220 : 320, 180, 0.025, 0.08);
    },
    upSound: () => click(4200, 0.012, 0.12),
  },
};
