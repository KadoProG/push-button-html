import type { OptionDef } from '../../lib/options';

export const RED_OPTIONS = [
  {
    id: 'color',
    label: '色',
    choices: [
      { id: 'red', label: '赤', swatch: '#ff4632' },
      { id: 'blue', label: '青', swatch: '#2f7df0' },
      { id: 'green', label: '緑', swatch: '#22b356' },
      { id: 'yellow', label: '黄', swatch: '#ffd21f' },
      { id: 'black', label: '黒', swatch: '#2e2e32' },
      { id: 'white', label: '白', swatch: '#f2f0ea' },
    ],
  },
  {
    id: 'label',
    label: '文字',
    choices: [
      { id: 'osu', label: '押す' },
      { id: 'push', label: 'PUSH' },
      { id: 'emergency', label: '非常' },
      { id: 'bang', label: '！' },
      { id: 'none', label: 'なし' },
    ],
  },
  {
    id: 'base',
    label: '台座',
    choices: [
      { id: 'white', label: '白' },
      { id: 'black', label: '黒' },
      { id: 'metal', label: '金属' },
      { id: 'hazard', label: '黄と黒のしま' },
    ],
  },
  {
    id: 'size',
    label: '大きさ',
    choices: [
      { id: 'large', label: '大' },
      { id: 'medium', label: '中' },
      { id: 'small', label: '小' },
    ],
  },
  {
    id: 'depth',
    label: '押し込みの深さ',
    choices: [
      { id: 'normal', label: 'ふつう' },
      { id: 'shallow', label: '浅い' },
      { id: 'deep', label: '深い' },
    ],
  },
  {
    id: 'motion',
    label: '動き',
    choices: [
      { id: 'smooth', label: 'なめらか' },
      { id: 'bouncy', label: 'ぷるぷる' },
      { id: 'none', label: 'アニメーションなし' },
    ],
  },
  {
    id: 'charge',
    label: '長押しでためる',
    choices: [
      { id: 'on', label: 'オン' },
      { id: 'off', label: 'オフ' },
    ],
  },
  {
    id: 'confetti',
    label: '紙吹雪',
    choices: [
      { id: 'full', label: '満タンのとき' },
      { id: 'always', label: '毎回' },
      { id: 'none', label: 'なし' },
    ],
  },
  {
    id: 'sound',
    label: '音',
    choices: [
      { id: 'doremi', label: 'ドレミ' },
      { id: 'drum', label: '太鼓' },
      { id: 'pico', label: 'ピコピコ' },
      { id: 'buzzer', label: 'ブザー' },
    ],
  },
  {
    id: 'glow',
    label: '押すと光る',
    choices: [
      { id: 'off', label: 'オフ' },
      { id: 'on', label: 'オン' },
    ],
  },
] as const satisfies readonly OptionDef[];
