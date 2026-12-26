import { useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import { tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { DoorLeaf } from './DoorLeaf';
import { TRAIN_OPTIONS } from './options';
import { SCENERIES } from './sceneries';
import layout from './TrainDoorButtons.module.css';
import { TYPES, type Action, type TrainType } from './types';

const MESSAGES = {
  open: { already: 'もう開いています', moving: 'ドアが開きます' },
  close: { already: 'もう閉まっています', moving: 'ドアが閉まります' },
};

function DoorIcon({ action }: { action: Action }) {
  return (
    <svg viewBox="0 0 40 24" aria-hidden="true">
      <path d={action === 'open' ? 'M16 2v20L2 12zM24 2v20l14-10z' : 'M2 2v20l14-10zM38 2v20L24 12z'} />
    </svg>
  );
}

type Props = PanelProps & {
  type: TrainType;
  scenery: (typeof SCENERIES)[keyof typeof SCENERIES];
};

function TrainDoors({ type, scenery, hit, say, isActive }: Props) {
  const [door, setDoor, getDoor] = useLiveState<Action>('close');
  /** 動いている間、押したほうのボタンを光らせる */
  const [lit, setLit] = useState<Action | null>(null);
  const after = useTimers();
  const cancel = useRef<() => void>(undefined);
  const s = type.styles;

  function move(action: Action) {
    cancel.current?.();
    setDoor(action);
    setLit(action);
    say(MESSAGES[action].moving);
    if (isActive()) type.moveSound(action);

    cancel.current = after(type.doorMs + 100, () => {
      setLit(null);
      if (isActive()) tone(120, 50, 0.14, 0.4);
      if (action === 'close') {
        say('ご協力ありがとうございます');
        return;
      }
      say(type.autoCloseMs ? `${scenery.message}（まもなく自動で閉まります）` : scenery.message);
      if (type.autoCloseMs) cancel.current = after(type.autoCloseMs, () => move('close'));
    });
  }

  const push = (action: Action) => {
    type.pressSound();
    hit(type.captions[action]);
    if (getDoor() === action) say(MESSAGES[action].already);
    else move(action);
  };

  return (
    <div className={`${layout.train} ${s.train}`}>
      <div className={layout.doorway}>
        <output className={layout.led} aria-live="off">
          <b>ただいま {scenery.station}</b>
        </output>
        <div className={layout.opening} data-open={door === 'open' || undefined}>
          <scenery.Scene className={layout.scenery} station={scenery.station} />
          <div className={`${layout.leaf} ${layout.left}`}>
            <DoorLeaf look={type.door} />
          </div>
          <div className={`${layout.leaf} ${layout.right}`}>
            <DoorLeaf look={type.door} />
          </div>
        </div>
      </div>
      <div className={s.housing}>
        <b className={s.title}>{type.title}</b>
        {type.buttons.map((action) => (
          <PressButton
            key={action}
            // 押して意味があるのは、開いているときの「しめる」と、閉まっているときの「ひらく」
            className={`${s.button} ${s[action]} ${door !== action && !lit ? s.ready : ''}`}
            aria-label={type.captions[action]}
            lit={lit === action}
            onDown={() => push(action)}
          >
            <span className={s.ring}>
              <span className={s.cap}>
                {type.capText ? <b>{action === 'open' ? '開' : '閉'}</b> : <DoorIcon action={action} />}
              </span>
            </span>
            <span className={s.caption}>{type.captions[action]}</span>
          </PressButton>
        ))}
      </div>
    </div>
  );
}

export function TrainDoorButtons(props: PanelProps) {
  const { type, scenery } = readOptions(TRAIN_OPTIONS, props.options);
  // タイプを変えたら、ドアを閉めた状態から作り直す
  return <TrainDoors key={type} type={TYPES[type]} scenery={SCENERIES[scenery]} {...props} />;
}
