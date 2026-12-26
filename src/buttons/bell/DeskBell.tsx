import { PressButton } from '../../components/PressButton';
import styles from './DeskBell.module.css';
import type { BellProps } from './types';

/** ホテルのフロントにある卓上ベル。上のつまみを叩くと鳴る */
export function DeskBell({ ringing, count, onPress }: BellProps) {
  return (
    <PressButton className={styles.bell} aria-label="卓上ベル" onDown={onPress}>
      <span className={styles.knob} />
      {/* 鳴らすたびに作り直して、震えをやり直す */}
      <span key={count} className={styles.dome} data-ringing={ringing || undefined} />
      <span className={styles.base} />
    </PressButton>
  );
}
