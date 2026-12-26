import type { OptionValues } from '../../lib/options';
import type { RED_OPTIONS } from './options';

type Values = OptionValues<typeof RED_OPTIONS>;

/** ボタンの色。天面は light → main → deep、側面は side と dark で塗る */
type Palette = {
  light: string;
  main: string;
  deep: string;
  side: string;
  dark: string;
  /** ボタンが沈む穴の色 */
  hole: string;
  text: string;
  /** ためのリングの色。台座の上で見える色にする */
  ring: string;
};

export const PALETTES: Record<Values['color'], Palette> = {
  red: {
    light: '#ff8b72',
    main: '#ff4632',
    deep: '#d81f15',
    side: '#c41a14',
    dark: '#780909',
    hole: '#3d0a08',
    text: '#fff',
    ring: '#ff4632',
  },
  blue: {
    light: '#8cc2ff',
    main: '#2f7df0',
    deep: '#1557c4',
    side: '#1450b0',
    dark: '#0a2c6b',
    hole: '#071a3d',
    text: '#fff',
    ring: '#2f7df0',
  },
  green: {
    light: '#8be8a4',
    main: '#22b356',
    deep: '#128a3b',
    side: '#0f7a34',
    dark: '#064a1d',
    hole: '#052a12',
    text: '#fff',
    ring: '#22b356',
  },
  yellow: {
    light: '#fff3ad',
    main: '#ffd21f',
    deep: '#e6ac00',
    side: '#c99500',
    dark: '#7a5a00',
    hole: '#3d2c00',
    text: '#3a2a00',
    ring: '#f0a800',
  },
  black: {
    light: '#85858a',
    main: '#2e2e32',
    deep: '#17171a',
    side: '#232326',
    dark: '#050506',
    hole: '#000',
    text: '#fff',
    ring: '#ff4632',
  },
  white: {
    light: '#fff',
    main: '#f2f0ea',
    deep: '#cfcbc0',
    side: '#bdb9ae',
    dark: '#85817a',
    hole: '#2a2926',
    text: '#33312c',
    ring: '#ff9d2e',
  },
};

export const LABELS: Record<Values['label'], string> = {
  osu: '押す',
  push: 'PUSH',
  emergency: '非常',
  bang: '！',
  none: '',
};

/** 大きさの倍率 */
export const SIZES: Record<Values['size'], number> = { large: 1, medium: 0.8, small: 0.6 };

/** 押し込める深さの倍率 */
export const DEPTHS: Record<Values['depth'], number> = { normal: 1, shallow: 0.55, deep: 1.5 };

export type Spring = { stiffness: number; damping: number };

/** ばねの設定。damping を小さくすると、行き過ぎて跳ね返る。null は一瞬で動かす */
export const SPRINGS: Record<Values['motion'], { down: Spring; up: Spring } | null> = {
  smooth: { down: { stiffness: 3200, damping: 113 }, up: { stiffness: 1100, damping: 66 } },
  bouncy: { down: { stiffness: 1500, damping: 30 }, up: { stiffness: 520, damping: 9 } },
  none: null,
};
