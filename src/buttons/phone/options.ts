import type { OptionDef } from '../../lib/options';

export const PHONE_OPTIONS = [
  {
    id: 'type',
    label: '世代',
    choices: [
      { id: 'island', label: '最新' },
      { id: 'home', label: 'ホームボタン' },
      { id: 'classic', label: 'クラシック' },
    ],
  },
  {
    id: 'color',
    label: '本体の色',
    choices: [
      { id: 'silver', label: 'シルバー', swatch: '#d9dcde' },
      { id: 'black', label: 'ブラック', swatch: '#2c2c2e' },
      { id: 'gold', label: 'ゴールド', swatch: '#e3cd98' },
    ],
  },
] as const satisfies readonly OptionDef[];
