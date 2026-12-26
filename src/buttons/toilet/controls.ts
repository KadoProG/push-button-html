export type FlushSize = 'big' | 'small';
export type Spray = 'oshiri' | 'bidet';

/** 水勢の段階の数 */
export const PRESSURE_LEVELS = 5;

/** 便器の状態と、それを動かす操作。タイプごとの操作盤に渡す */
export type ToiletControls = {
  spray: Spray | null;
  /** 1 から PRESSURE_LEVELS まで */
  pressure: number;
  /** 流水音を流しているか */
  masking: boolean;
  /** label は、履歴に残すボタンの名前 */
  onFlush: (size: FlushSize, label: string) => void;
  onSpray: (kind: Spray) => void;
  onStop: () => void;
  onPressure: (delta: number) => void;
  onMasking: () => void;
};
