import type { OptionDef } from '../../lib/options';

export const BELL_OPTIONS = [
  {
    id: 'type',
    label: 'タイプ',
    choices: [
      { id: 'quiz', label: 'クイズの早押し' },
      { id: 'order', label: 'ファミレスの呼び出し' },
      { id: 'desk', label: '卓上ベル' },
      { id: 'door', label: '玄関のチャイム' },
    ],
  },
] as const satisfies readonly OptionDef[];
