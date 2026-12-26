import type { OptionDef } from '../../lib/options';

export const SWITCH_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'wide', label: 'ワイドスイッチ' },
      { id: 'tumbler', label: '昔のスイッチ' },
      { id: 'push', label: '昭和の押しボタン' },
    ],
  },
] as const satisfies readonly OptionDef[];
