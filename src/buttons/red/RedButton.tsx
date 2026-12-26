import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { PressButton } from '../../components/PressButton';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { DEPTHS, LABELS, PALETTES, SIZES, SPRINGS } from './looks';
import { RED_OPTIONS } from './options';
import styles from './RedButton.module.css';
import { RedButtonMotion, type RedButtonPhase } from './RedButtonMotion';
import { SOUNDS } from './sounds';

/** この間隔（ミリ秒）より短ければ、連打とみなす */
const COMBO_GAP = 900;

export function RedButton({ hint, options, hit }: PanelProps) {
  const o = readOptions(RED_OPTIONS, options);
  const unitRef = useRef<HTMLDivElement>(null);
  const plungerRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGEllipseElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useRef<RedButtonMotion>(null);
  const stats = useRef({ total: 0, combo: 0, last: -Infinity });
  const [phase, setPhase] = useState<RedButtonPhase>('idle');

  useEffect(() => {
    const m = new RedButtonMotion(
      {
        unit: unitRef.current!,
        plunger: plungerRef.current!,
        ring: ringRef.current!,
        canvas: canvasRef.current!,
      },
      setPhase,
    );
    motion.current = m;
    return () => m.destroy();
  }, []);

  const canCharge = o.charge === 'on';
  useEffect(() => {
    motion.current?.configure({ springs: SPRINGS[o.motion], charge: canCharge });
  }, [o.motion, canCharge]);

  const sound = SOUNDS[o.sound];

  const handleDown = () => {
    motion.current?.press();
    sound.down();
  };

  const handleUp = (completed: boolean) => {
    const charge = motion.current?.release() ?? 0;
    if (!completed) return;

    const s = stats.current;
    const now = performance.now();
    s.combo = now - s.last < COMBO_GAP ? s.combo + 1 : 0;
    s.last = now;
    s.total++;

    const full = charge >= 1;
    sound.up(s.combo);
    if (full) sound.full();
    if (o.confetti === 'always' || (o.confetti === 'full' && full)) motion.current?.celebrate();

    if (full) hit('押す（満タン）', '満タン、お見事！');
    else if (s.combo >= 12) hit('押す', '止まらなくなってきた');
    else if (s.combo >= 5) hit('押す', 'いいリズム');
    else if (s.total === 1) hit('押す', 'ね、もう一回');
    else if (charge > 0.25) hit('押す', 'もう少しで満タン');
    else hit('押す', canCharge ? hint : '何回でもどうぞ');
  };

  const palette = PALETTES[o.color];
  const text = phase === 'charging' ? 'ぐぐ' : phase === 'full' ? '放せ' : LABELS[o.label];
  const style = {
    '--size': SIZES[o.size],
    '--depth': DEPTHS[o.depth],
    '--light': palette.light,
    '--main': palette.main,
    '--deep': palette.deep,
    '--side': palette.side,
    '--dark': palette.dark,
    '--hole': palette.hole,
    '--text': palette.text,
    '--ring': palette.ring,
  } as CSSProperties;

  return (
    <div ref={unitRef} className={styles.unit} style={style} data-base={o.base}>
      <div className={styles.shade} />
      <div className={styles.base} />
      <div className={styles.rim} />
      <svg className={styles.gauge} viewBox="0 0 400 288" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className={styles.track} cx="200" cy="144" rx="178" ry="128" />
        <ellipse
          ref={ringRef}
          className={styles.ring}
          cx="200"
          cy="144"
          rx="178"
          ry="128"
          pathLength="100"
          strokeDasharray="0 200"
        />
      </svg>
      <div className={styles.hole} />
      <PressButton
        className={styles.button}
        aria-label="押す"
        onDown={handleDown}
        onUp={handleUp}
        onPointerEnter={(e) => e.pointerType === 'mouse' && motion.current?.hover(true)}
        onPointerLeave={() => motion.current?.hover(false)}
      >
        <span ref={plungerRef} className={styles.plunger}>
          <span className={styles.side} />
          <span className={styles.cap} data-glow={(o.glow === 'on' && phase !== 'idle') || undefined}>
            <span className={`display ${styles.label}`} data-long={text.length > 2 || undefined}>
              {text}
            </span>
          </span>
        </span>
      </PressButton>
      {createPortal(
        <canvas ref={canvasRef} className={styles.confetti} aria-hidden="true" />,
        document.body,
      )}
    </div>
  );
}
