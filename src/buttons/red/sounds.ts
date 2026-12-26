import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { RED_OPTIONS } from './options';

/** 続けて押すと上がっていくドレミ（Hz） */
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];

type SoundSet = {
  down: () => void;
  /** combo は、続けて押した回数（0 から） */
  up: (combo: number) => void;
  /** 満タンで放したとき */
  full: () => void;
};

const fanfare = (type: OscillatorType) =>
  [0, 2, 4, 5, 7].forEach((k, i) => tone(SCALE[k], SCALE[k], 0.35, 0.16, type, i * 0.06));

export const SOUNDS: Record<OptionValues<typeof RED_OPTIONS>['sound'], SoundSet> = {
  doremi: {
    down: () => {
      tone(190, 55, 0.11, 0.5);
      tone(1500, 500, 0.025, 0.12, 'square');
    },
    up: (combo) => {
      const note = SCALE[combo % SCALE.length];
      tone(note, note * 1.02, 0.22, 0.2, 'triangle');
    },
    full: () => fanfare('triangle'),
  },
  drum: {
    down: () => {
      tone(130, 42, 0.28, 0.8);
      click(320, 0.09, 0.7);
    },
    up: () => click(3800, 0.03, 0.2),
    full: () => [0, 0.11, 0.22, 0.4].forEach((t) => tone(150, 45, 0.3, 0.7, 'sine', t)),
  },
  pico: {
    down: () => tone(1200, 1800, 0.06, 0.12, 'square'),
    up: (combo) => {
      const note = SCALE[combo % SCALE.length] * 2;
      tone(note, note * 1.5, 0.09, 0.1, 'square');
    },
    full: () => fanfare('square'),
  },
  buzzer: {
    down: () => tone(155, 150, 0.4, 0.22, 'sawtooth'),
    up: () => click(900, 0.04, 0.4),
    full: () => [0, 0.25, 0.5].forEach((t) => tone(155, 150, 0.2, 0.22, 'sawtooth', t)),
  },
};
