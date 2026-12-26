import { click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import type { LampKind } from './Lamps';
import type { SWITCH_OPTIONS } from './options';
import push from './skins/push.module.css';
import tumbler from './skins/tumbler.module.css';
import wide from './skins/wide.module.css';

/** タイプごとに違うところ。見た目は、同じクラス名を持つ CSS を差し替える */
export type SwitchType = {
  styles: Record<string, string>;
  /** スイッチと明かりの数 */
  count: number;
  lamp: LampKind;
  /** toggle: 1つを押すたびに入り切りする / pair: 「入」と「切」の2つのボタンがある */
  action: 'toggle' | 'pair';
  sound: () => void;
};

export const TYPES: Record<OptionValues<typeof SWITCH_OPTIONS>['type'], SwitchType> = {
  // いまの家の、面の広いスイッチ。切れている間は、緑のランプで場所を知らせる
  wide: {
    styles: wide,
    count: 3,
    lamp: 'downlight',
    action: 'toggle',
    sound: () => {
      click(1400, 0.03, 0.6);
      tone(220, 120, 0.04, 0.2);
    },
  },
  // 小さなシーソーを、パチンと倒す
  tumbler: {
    styles: tumbler,
    count: 2,
    lamp: 'pendant',
    action: 'toggle',
    sound: () => {
      click(2200, 0.04, 0.9);
      tone(300, 100, 0.05, 0.4);
    },
  },
  // 白を押すと入り、黒を押すと切れる。押したほうが沈み、もう片方が飛び出す
  push: {
    styles: push,
    count: 1,
    lamp: 'bulb',
    action: 'pair',
    sound: () => {
      click(700, 0.06, 0.9);
      tone(160, 70, 0.08, 0.5);
    },
  },
};
