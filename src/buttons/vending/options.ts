import type { OptionDef } from '../../lib/options';

export const VENDING_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'modern', label: 'いまの自販機' },
      { id: 'retro', label: '昭和の自販機' },
    ],
  },
  {
    id: 'season',
    label: '季節',
    choices: [
      { id: 'mixed', label: '春・秋（両方）' },
      { id: 'cold', label: '夏（つめた〜い）' },
      { id: 'hot', label: '冬（あったか〜い）' },
    ],
  },
] as const satisfies readonly OptionDef[];
