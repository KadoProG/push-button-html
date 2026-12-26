import type { ComponentType } from 'react';
import { bell, click, tone } from '../../lib/sound';
import type { OptionValues } from '../../lib/options';
import { DeskBell } from './DeskBell';
import { Doorbell } from './Doorbell';
import type { BELL_OPTIONS } from './options';
import { OrderButton } from './OrderButton';
import { QuizButton } from './QuizButton';

export type BellProps = {
  /** 鳴ってから、しばらくの間 true */
  ringing: boolean;
  /** 鳴らした回数。鳴らすたびに動きをやり直すのに使う */
  count: number;
  onPress: () => void;
};

export type BellType = {
  Component: ComponentType<BellProps>;
  /** 履歴に残すボタンの名前 */
  label: string;
  sound: () => void;
  message: string;
  /** 鳴りおわったあとのひとこと */
  afterMessage: string;
  /** 鳴っている扱いにする時間（ミリ秒） */
  ringMs: number;
  /** 鳴っている間は押しても鳴らないとき、そのひとこと。null なら何度でも鳴る */
  lockedMessage: string | null;
};

const press = () => {
  click(900, 0.04, 0.7);
  tone(200, 90, 0.06, 0.3);
};

export const TYPES: Record<OptionValues<typeof BELL_OPTIONS>['type'], BellType> = {
  // 押すと札が立ち、あとから押しても反応しない
  quiz: {
    Component: QuizButton,
    label: '早押しボタン',
    sound: () => {
      press();
      bell(1568, 0.02, 0.2);
      bell(1245, 0.16, 0.9);
    },
    message: 'ピンポン！ はい、いちばん早かった',
    afterMessage: '次の問題です',
    ringMs: 2600,
    lockedMessage: 'もう押しています。答えをどうぞ',
  },
  // 押すと、壁の表示器にテーブルの番号が出る
  order: {
    Component: OrderButton,
    label: '呼び出しボタン',
    sound: () => {
      press();
      bell(1319, 0.05, 0.5);
      bell(1047, 0.4, 1.3);
    },
    message: 'ピンポーン。12番テーブルさん、ただいま伺います',
    afterMessage: '店員さんは、まだ来ません',
    ringMs: 4500,
    lockedMessage: 'もう呼んであります。少々お待ちください',
  },
  // 上のつまみを叩くと、澄んだ音が長く残る
  desk: {
    Component: DeskBell,
    label: '卓上ベル',
    sound: () => {
      click(3200, 0.02, 0.6);
      bell(2637, 0, 2.4);
      tone(5274, 5274, 1.2, 0.03);
    },
    message: 'チーン',
    afterMessage: 'フロントには、だれもいないようです',
    ringMs: 2400,
    lockedMessage: null,
  },
  door: {
    Component: Doorbell,
    label: 'チャイム',
    sound: () => {
      press();
      bell(659, 0.05, 1);
      bell(523, 0.6, 1.8);
    },
    message: 'ピーン、ポーン',
    afterMessage: '……留守のようです',
    ringMs: 2800,
    lockedMessage: null,
  },
};
