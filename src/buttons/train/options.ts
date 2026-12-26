import type { OptionDef } from '../../lib/options';

export const TRAIN_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'metro', label: '首都圏の通勤電車' },
      { id: 'local', label: 'ローカル線' },
      { id: 'europe', label: 'ヨーロッパ' },
    ],
  },
  {
    id: 'scenery',
    label: '景色',
    choices: [
      { id: 'sea', label: '海' },
      { id: 'city', label: '都会' },
      { id: 'snow', label: '雪国' },
      { id: 'night', label: '夜' },
    ],
  },
] as const satisfies readonly OptionDef[];
