import type { OptionDef } from '../../lib/options';

export const GAMEPAD_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'retro', label: '8ビット機' },
      { id: 'modern', label: 'いまのコントローラー' },
      { id: 'arcade', label: 'アーケード' },
    ],
  },
] as const satisfies readonly OptionDef[];
