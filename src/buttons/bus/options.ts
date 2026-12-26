import type { OptionDef } from '../../lib/options';

export const BUS_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'standard', label: 'いまのバス' },
      { id: 'retro', label: '昭和のバス' },
      { id: 'latest', label: '最新のバス' },
    ],
  },
] as const satisfies readonly OptionDef[];
