import type { ComponentType } from 'react';
import type { OptionValues } from '../../lib/options';
import type { TRAIN_OPTIONS } from './options';
import { City } from './scenes/City';
import { Night } from './scenes/Night';
import { Sea } from './scenes/Sea';
import { Snow } from './scenes/Snow';

export type SceneProps = { className?: string; station: string };

type Scenery = {
  /** 架空の駅名。車内の表示器と、ホームの駅名標に出る */
  station: string;
  /** ドアが開ききったときのひとこと */
  message: string;
  Scene: ComponentType<SceneProps>;
};

export const SCENERIES: Record<OptionValues<typeof TRAIN_OPTIONS>['scenery'], Scenery> = {
  sea: { station: '汐見浜', message: '海の見える駅です。潮のにおいがします', Scene: Sea },
  city: { station: '新中央', message: 'ビルの谷間の駅です。発車まで少しあります', Scene: City },
  snow: { station: '白峰', message: '外は氷点下です。早めに閉めましょう', Scene: Snow },
  night: { station: '星見台', message: '最終電車です。星がよく見えます', Scene: Night },
};
