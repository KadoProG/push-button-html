import type { OptionDef } from '../../lib/options';

export const PHONE_OPTIONS = [
  {
    id: 'type',
    label: '機種',
    choices: [
      { id: 'island', label: 'iPhone' },
      { id: 'home', label: 'iPhone（ホームボタン）' },
      { id: 'classic', label: 'iPhone（クラシック）' },
      { id: 'pixel', label: 'Android' },
      { id: 'nav', label: 'Android（3ボタン）' },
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
