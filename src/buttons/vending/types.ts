import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { VENDING_OPTIONS } from './options';
import modern from './skins/modern.module.css';
import retro from './skins/retro.module.css';

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type VendingType = {
  styles: Record<string, string>;
  /** 上の帯に書く文字 */
  brand: string;
  /** 缶しか売らないか */
  cansOnly: boolean;
  /** 値段をそろえるとき、その値段。null なら商品ごと */
  flatPrice: number | null;
  /** 当たり付きの数字の表示があるか */
  lottery: boolean;
  pressSound: () => void;
};

export const TYPES: Record<OptionValues<typeof VENDING_OPTIONS>['type'], VendingType> = {
  // 青く光るボタンと、当たり付きの数字の表示
  modern: {
    styles: modern,
    brand: 'DRINK',
    cansOnly: false,
    flatPrice: null,
    lottery: true,
    pressSound: () => tone(1800, 1800, 0.07, 0.12),
  },
  // 赤いランプの付いた四角い押しボタン。どれでも100円
  retro: {
    styles: retro,
    brand: 'のみもの',
    cansOnly: true,
    flatPrice: 100,
    lottery: false,
    pressSound: () => {
      click(600, 0.06, 0.9);
      tone(150, 60, 0.08, 0.5);
    },
  },
};

/** 商品が取り出し口に落ちる音 */
export function dropSound() {
  tone(95, 45, 0.28, 0.7);
  click(320, 0.16, 0.9);
  click(900, 0.05, 0.4);
}

/** 当たり付きの数字を決める。そろえば当たり */
export function rollLottery() {
  const win = Math.random() < 0.15;
  const lead = String(Math.floor(Math.random() * 10)).repeat(3);
  const last = win ? lead[0] : String((Number(lead[0]) + 1 + Math.floor(Math.random() * 9)) % 10);
  return { digits: lead + last, win };
}
