import { useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useTimers } from '../../hooks/useTimers';
import { readOptions, type OptionValues } from '../../lib/options';
import { bell, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { DrinkArt } from './DrinkArt';
import { DRINKS, type Drink } from './drinks';
import { VENDING_OPTIONS } from './options';
import { dropSound, rollLottery, TYPES, type VendingType } from './types';

type Season = OptionValues<typeof VENDING_OPTIONS>['season'];

const isHot = (drink: Drink, season: Season) =>
  season === 'hot' || (season === 'mixed' && drink.hot);

/** ボタンを押してから、商品が落ちてくるまでの時間（ミリ秒） */
const DROP_MS = 380;

type Props = PanelProps & { type: VendingType; season: Season };

function Machine({ type, season, hit, say, isActive }: Props) {
  /** 取り出し口にある商品 */
  const [served, setServed] = useState<Drink | null>(null);
  const [digits, setDigits] = useState('----');
  const after = useTimers();
  const s = type.styles;
  const shapeOf = (drink: Drink) => (type.cansOnly ? 'can' : drink.shape);

  const select = (drink: Drink) => {
    type.pressSound();
    if (drink.soldOut) {
      tone(200, 190, 0.25, 0.15, 'square', 0.05);
      hit(drink.name, '売り切れです。ほかのものをどうぞ');
      return;
    }
    const hot = isHot(drink, season);
    hit(drink.name, `${drink.name}を選びました`);
    after(DROP_MS, () => {
      setServed(drink);
      if (isActive()) dropSound();
      if (!type.lottery) {
        say(`ガコン。${hot ? 'あったか〜い' : 'つめた〜い'}${drink.name}が出てきました`);
        return;
      }
      const { digits: rolled, win } = rollLottery();
      setDigits(rolled);
      if (win && isActive()) [1047, 1319, 1568, 2093].forEach((f, i) => bell(f, 0.5 + i * 0.12, 0.4));
      say(
        win
          ? `ガコン。${rolled} がそろいました。当たり！ もう1本どうぞ`
          : `ガコン。${hot ? 'あったか〜い' : 'つめた〜い'}${drink.name}が出てきました`,
      );
    });
  };

  const takeOut = () => {
    type.pressSound();
    hit('取り出し口', served ? `${served.name}を取り出しました` : '取り出し口は空です');
    setServed(null);
  };

  return (
    <div className={s.machine}>
      <b className={s.brand}>{type.brand}</b>
      <div className={s.shelf}>
        {DRINKS.map((drink) => (
          <div key={drink.name} className={s.slot}>
            <DrinkArt className={s.item} drink={drink} shape={shapeOf(drink)} />
            <div className={s.strip} data-hot={isHot(drink, season) || undefined}>
              <span>{isHot(drink, season) ? '温' : '冷'}</span>
              <b>{type.flatPrice ?? drink.price}</b>
            </div>
            <PressButton
              className={s.select}
              aria-label={drink.soldOut ? `${drink.name}（売り切れ）` : drink.name}
              lit={!drink.soldOut}
              onDown={() => select(drink)}
            >
              <span className={s.cap}>{drink.soldOut && <b>売切</b>}</span>
            </PressButton>
          </div>
        ))}
      </div>
      <div className={s.lower}>
        {type.lottery ? (
          <output className={s.lottery} aria-label="当たり付きの数字">
            <b>{digits}</b>
          </output>
        ) : (
          <span className={s.coin} />
        )}
        <PressButton className={s.tray} aria-label="取り出し口" onDown={takeOut}>
          {served && <DrinkArt className={s.served} drink={served} shape={shapeOf(served)} />}
        </PressButton>
      </div>
    </div>
  );
}

export function VendingMachine(props: PanelProps) {
  const { type, season } = readOptions(VENDING_OPTIONS, props.options);
  // タイプを変えたら、取り出し口を空にして作り直す
  return <Machine key={type} type={TYPES[type]} season={season} {...props} />;
}
