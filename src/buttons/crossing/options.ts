import type { OptionDef } from '../../lib/options';

export const CROSSING_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'standard', label: 'いまの押ボタン' },
      { id: 'retro', label: '旧型' },
      { id: 'latest', label: 'タッチ式' },
    ],
  },
] as const satisfies readonly OptionDef[];
