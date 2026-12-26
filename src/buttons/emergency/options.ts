import type { OptionDef } from '../../lib/options';

export const EMERGENCY_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'fire', label: '火災報知器' },
      { id: 'estop', label: '工場の非常停止' },
      { id: 'station', label: '駅の非常停止' },
    ],
  },
] as const satisfies readonly OptionDef[];
