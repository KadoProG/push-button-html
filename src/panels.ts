import type { ComponentType } from 'react';
import { BellButtons } from './buttons/bell/BellButtons';
import { BELL_OPTIONS } from './buttons/bell/options';
import { BusButton } from './buttons/bus/BusButton';
import { BUS_OPTIONS } from './buttons/bus/options';
import { CrossingButton } from './buttons/crossing/CrossingButton';
import { CROSSING_OPTIONS } from './buttons/crossing/options';
import { ElevatorButtons } from './buttons/elevator/ElevatorButtons';
import { ELEVATOR_OPTIONS } from './buttons/elevator/options';
import { EmergencyButtons } from './buttons/emergency/EmergencyButtons';
import { EMERGENCY_OPTIONS } from './buttons/emergency/options';
import { Gamepad } from './buttons/gamepad/Gamepad';
import { GAMEPAD_OPTIONS } from './buttons/gamepad/options';
import { KeyboardButtons } from './buttons/keyboard/KeyboardButtons';
import { KEYBOARD_OPTIONS } from './buttons/keyboard/options';
import { PHONE_OPTIONS } from './buttons/phone/options';
import { PhoneButtons } from './buttons/phone/PhoneButtons';
import { RED_OPTIONS } from './buttons/red/options';
import { RedButton } from './buttons/red/RedButton';
import { LightSwitches } from './buttons/switch/LightSwitches';
import { SWITCH_OPTIONS } from './buttons/switch/options';
import { TOILET_OPTIONS } from './buttons/toilet/options';
import { ToiletButtons } from './buttons/toilet/ToiletButtons';
import { TRAIN_OPTIONS } from './buttons/train/options';
import { TrainDoorButtons } from './buttons/train/TrainDoorButtons';
import { VENDING_OPTIONS } from './buttons/vending/options';
import { VendingMachine } from './buttons/vending/VendingMachine';
import type { OptionDef, Options } from './lib/options';

/** 各ボタンの部品が受け取るもの。関数はどれも再描画で変わらない */
export type PanelProps = {
  /** 最初のひとこと */
  hint: string;
  /** 選ばれている設定。PanelDef の options に並べた項目の値が入る */
  options: Options;
  /** 押したことを数え、履歴に残す。label は押したもの。message を渡すと、ひとことも変える */
  hit: (label: string, message?: string) => void;
  /** ひとことだけを変える */
  say: (message: string) => void;
  /** いま画面に出ているか。遅れて鳴る音を、別のボタンの画面で鳴らさないために使う */
  isActive: () => boolean;
};

export type PanelDef = {
  /** URL のハッシュにも使う */
  id: string;
  name: string;
  /** 文字色 */
  ink: string;
  /** 文字色で塗った面に乗せる色 */
  onInk: string;
  background: string;
  hint: string;
  /** 画面の上で選べる項目。先頭の項目がそのまま並び、2つ目からは「設定」の中に入る */
  options: readonly OptionDef[];
  Component: ComponentType<PanelProps>;
};

/** ボタンの種類。増やすときは、部品を作ってここに1件足す */
export const PANELS: readonly PanelDef[] = [
  {
    id: 'red',
    name: '赤いボタン',
    ink: 'light-dark(#3a1500, #ffe9a8)',
    onInk: 'light-dark(#ffcb1f, #3a2900)',
    background:
      'linear-gradient(light-dark(#ffcb1f, #3a2900) 54%, light-dark(#f5b400, #2b1e00) 54%)',
    hint: '長押しすると、たまります',
    options: RED_OPTIONS,
    Component: RedButton,
  },
  {
    id: 'elevator',
    name: 'エレベーター',
    ink: '#fff',
    onInk: '#5c1a23',
    background: 'light-dark(#8c2b36, #3b1117)',
    hint: '行き先の階を押してください',
    options: ELEVATOR_OPTIONS,
    Component: ElevatorButtons,
  },
  {
    id: 'train',
    name: '電車のドア',
    ink: '#fff',
    onInk: '#0a4f56',
    background: 'light-dark(#12808a, #0a3a40)',
    hint: 'ドアを開けてください',
    options: TRAIN_OPTIONS,
    Component: TrainDoorButtons,
  },
  {
    id: 'keyboard',
    name: 'キーボード',
    ink: 'light-dark(#10283a, #dff0fc)',
    onInk: 'light-dark(#cfe7f8, #17344a)',
    background: 'light-dark(#8fc3e8, #17344a)',
    hint: '手元のキーでも打てます',
    options: KEYBOARD_OPTIONS,
    Component: KeyboardButtons,
  },
  {
    id: 'phone',
    name: 'スマホの電源',
    ink: 'light-dark(#4a1420, #ffdbe1)',
    onInk: 'light-dark(#ffdbe1, #4a1f2a)',
    background: 'light-dark(#f7b3bd, #4a1f2a)',
    hint: '右の側面を押す。長押しで電源オフ',
    options: PHONE_OPTIONS,
    Component: PhoneButtons,
  },
  {
    id: 'bus',
    name: 'バスの降車',
    ink: 'light-dark(#06251f, #d9f7ef)',
    onInk: 'light-dark(#d9f7ef, #15403a)',
    background: 'light-dark(#4fae9b, #15403a)',
    hint: '次で降りますか？',
    options: BUS_OPTIONS,
    Component: BusButton,
  },
  {
    id: 'crossing',
    name: '歩行者用信号',
    ink: '#fff',
    onInk: '#1d3653',
    background: 'light-dark(#35597d, #13243a)',
    hint: '渡るときに押してください',
    options: CROSSING_OPTIONS,
    Component: CrossingButton,
  },
  {
    id: 'toilet',
    name: 'トイレ',
    ink: 'light-dark(#0b3238, #d8f4f7)',
    onInk: 'light-dark(#d8f4f7, #12383d)',
    background: 'light-dark(#8ecfd6, #12383d)',
    hint: '用が済んだら、流してください',
    options: TOILET_OPTIONS,
    Component: ToiletButtons,
  },
  {
    id: 'switch',
    name: '電気のスイッチ',
    ink: 'light-dark(#3a2c12, #f6e7c4)',
    onInk: 'light-dark(#f6e7c4, #2a2419)',
    background: 'light-dark(#e3d2ad, #2a2419)',
    hint: 'つけたり消したり、どうぞ',
    options: SWITCH_OPTIONS,
    Component: LightSwitches,
  },
  {
    id: 'bell',
    name: '早押し・呼び鈴',
    ink: 'light-dark(#3a1404, #ffe3d1)',
    onInk: 'light-dark(#ffe3d1, #42200f)',
    background: 'light-dark(#f3a071, #42200f)',
    hint: '鳴らしたいときに、どうぞ',
    options: BELL_OPTIONS,
    Component: BellButtons,
  },
  {
    id: 'vending',
    name: '自動販売機',
    ink: 'light-dark(#10263f, #dbe9fb)',
    onInk: 'light-dark(#dbe9fb, #16202e)',
    background: 'light-dark(#a9c4e6, #16202e)',
    hint: '飲みたいものを選んでください',
    options: VENDING_OPTIONS,
    Component: VendingMachine,
  },
  {
    id: 'gamepad',
    name: 'ゲームコントローラー',
    ink: 'light-dark(#22123f, #e6dcff)',
    onInk: 'light-dark(#e6dcff, #221a38)',
    background: 'light-dark(#b8a6e0, #221a38)',
    hint: '好きなボタンを押してください',
    options: GAMEPAD_OPTIONS,
    Component: Gamepad,
  },
  {
    id: 'emergency',
    name: '非常ボタン',
    ink: 'light-dark(#3a0d08, #ffd9d2)',
    onInk: 'light-dark(#ffd9d2, #2a1414)',
    background: 'light-dark(#d9d3c7, #2a1414)',
    hint: '本当は、いたずらに押してはいけません',
    options: EMERGENCY_OPTIONS,
    Component: EmergencyButtons,
  },
];

/** URL に使う id の一覧 */
export const PANEL_IDS: readonly string[] = PANELS.map((panel) => panel.id);
