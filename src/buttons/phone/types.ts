import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { PHONE_OPTIONS } from './options';
import classic from './skins/classic.module.css';
import home from './skins/home.module.css';
import island from './skins/island.module.css';

/** 世代ごとに違うところ。本体の形とボタンの位置は、同じクラス名を持つ CSS を差し替える */
export type PhoneType = {
  styles: Record<string, string>;
  hasHomeButton: boolean;
  /** 電源ボタンのある場所。ひとことに使う */
  powerPlace: string;
  homeSound: () => void;
};

export const TYPES: Record<OptionValues<typeof PHONE_OPTIONS>['type'], PhoneType> = {
  // 全面が画面で、ホームボタンが無い
  island: {
    styles: island,
    hasHomeButton: false,
    powerPlace: '右の側面',
    homeSound: () => {},
  },
  // ホームボタンは沈まず、振動で押した感じを返す
  home: {
    styles: home,
    hasHomeButton: true,
    powerPlace: '右の側面',
    homeSound: () => tone(150, 60, 0.035, 0.5),
  },
  // 電源は上の面。ホームボタンは、カチッと沈む
  classic: {
    styles: classic,
    hasHomeButton: true,
    powerPlace: '上のボタン',
    homeSound: () => {
      click(1000, 0.04, 0.8);
      tone(200, 90, 0.05, 0.3);
    },
  },
};
