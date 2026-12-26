import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { PHONE_OPTIONS } from './options';
import classic from './skins/classic.module.css';
import home from './skins/home.module.css';
import island from './skins/island.module.css';
import nav from './skins/nav.module.css';
import pixel from './skins/pixel.module.css';

/** 機種ごとに違うところ。本体の形とボタンの位置は、同じクラス名を持つ CSS を差し替える */
export type PhoneType = {
  styles: Record<string, string>;
  /** none: 無い / button: 丸いホームボタン / nav: 「戻る・ホーム・履歴」の3つ */
  homeKind: 'none' | 'button' | 'nav';
  /** 電源ボタンのある場所。ひとことに使う */
  powerPlace: string;
  /** 電源を長押ししたときの画面。slider: スライドして切る / buttons: ボタンで選ぶ */
  powerMenu: 'slider' | 'buttons';
  homeSound: () => void;
};

const touchSound = () => tone(900, 900, 0.03, 0.08);

export const TYPES: Record<OptionValues<typeof PHONE_OPTIONS>['type'], PhoneType> = {
  // 全面が画面で、ホームボタンが無い
  island: {
    styles: island,
    homeKind: 'none',
    powerPlace: '右の側面',
    powerMenu: 'slider',
    homeSound: () => {},
  },
  // ホームボタンは沈まず、振動で押した感じを返す
  home: {
    styles: home,
    homeKind: 'button',
    powerPlace: '右の側面',
    powerMenu: 'slider',
    homeSound: () => tone(150, 60, 0.035, 0.5),
  },
  // 電源は上の面。ホームボタンは、カチッと沈む
  classic: {
    styles: classic,
    homeKind: 'button',
    powerPlace: '上のボタン',
    powerMenu: 'slider',
    homeSound: () => {
      click(1000, 0.04, 0.8);
      tone(200, 90, 0.05, 0.3);
    },
  },
  // 電源も音量も右の側面にある。画面の上に、カメラの丸い穴
  pixel: {
    styles: pixel,
    homeKind: 'none',
    powerPlace: '右の側面の上のボタン',
    powerMenu: 'buttons',
    homeSound: () => {},
  },
  // 画面の下に、触れると光る「戻る・ホーム・履歴」が並ぶ
  nav: {
    styles: nav,
    homeKind: 'nav',
    powerPlace: '右の側面',
    powerMenu: 'buttons',
    homeSound: touchSound,
  },
};
