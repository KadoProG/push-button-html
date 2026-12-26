import type { OptionDef } from '../../lib/options';

export const ELEVATOR_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'standard', label: 'ステンレス' },
      { id: 'retro', label: '昭和レトロ' },
      { id: 'modern', label: '最新タッチ式' },
    ],
  },
] as const satisfies readonly OptionDef[];
