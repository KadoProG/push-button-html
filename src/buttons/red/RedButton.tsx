import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PressButton } from '../../components/PressButton';
import { tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './RedButton.module.css';
import { RedButtonMotion, type RedButtonLabel } from './RedButtonMotion';

/** 続けて押すと上がっていくドレミ（Hz） */
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
/** この間隔（ミリ秒）より短ければ、連打とみなす */
const COMBO_GAP = 900;

export function RedButton({ hint, hit }: PanelProps) {
  const unitRef = useRef<HTMLDivElement>(null);
  const plungerRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGEllipseElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useRef<RedButtonMotion>(null);
  const stats = useRef({ total: 0, combo: 0, last: -Infinity });
  const [label, setLabel] = useState<RedButtonLabel>('押す');

  useEffect(() => {
    const m = new RedButtonMotion(
      {
        unit: unitRef.current!,
        plunger: plungerRef.current!,
        ring: ringRef.current!,
        canvas: canvasRef.current!,
      },
      setLabel,
    );
    motion.current = m;
    return () => m.destroy();
  }, []);

  const handleDown = () => {
    motion.current?.press();
    tone(190, 55, 0.11, 0.5);
    tone(1500, 500, 0.025, 0.12, 'square');
  };

  const handleUp = (completed: boolean) => {
    const charge = motion.current?.release() ?? 0;
    if (!completed) return;

    const s = stats.current;
    const now = performance.now();
    s.combo = now - s.last < COMBO_GAP ? s.combo + 1 : 0;
    s.last = now;
    s.total++;

    const note = SCALE[s.combo % SCALE.length];
    tone(note, note * 1.02, 0.22, 0.2, 'triangle');

    if (charge >= 1) {
      [0, 2, 4, 5, 7].forEach((k, i) =>
        tone(SCALE[k], SCALE[k], 0.35, 0.16, 'triangle', i * 0.06),
      );
      motion.current?.celebrate();
      hit('押す（満タン）', '満タン、お見事！');
    } else if (s.combo >= 12) hit('押す', '止まらなくなってきた');
    else if (s.combo >= 5) hit('押す', 'いいリズム');
    else if (s.total === 1) hit('押す', 'ね、もう一回');
    else if (charge > 0.25) hit('押す', 'もう少しで満タン');
    else hit('押す', hint);
  };

  return (
    <div ref={unitRef} className={styles.unit}>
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
          <span className={styles.cap}>
            <span className={`display ${styles.label}`}>{label}</span>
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
