import type { OptionDef } from '../../lib/options';

export const TOILET_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'washlet', label: '壁リモコン' },
      { id: 'valve', label: 'フラッシュバルブ' },
      { id: 'sensor', label: 'センサー式' },
    ],
  },
] as const satisfies readonly OptionDef[];
