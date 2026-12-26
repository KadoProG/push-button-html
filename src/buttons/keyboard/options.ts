import type { OptionDef } from '../../lib/options';

export const KEYBOARD_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'mechanical', label: 'メカニカル' },
      { id: 'typewriter', label: 'タイプライター' },
      { id: 'laptop', label: 'ノートパソコン' },
    ],
  },
] as const satisfies readonly OptionDef[];
