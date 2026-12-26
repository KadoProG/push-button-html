import { useEffect, useState } from 'react';
import styles from './LockScreen.module.css';

const DAYS = '日月火水木金土';

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** 時計の出ている待ち受け画面。note は、画面の下に出す案内 */
export function LockScreen({ note }: { note?: string }) {
  const now = useNow();
  return (
    <div className={styles.lock}>
      <small className={styles.date}>
        {`${now.getMonth() + 1}月${now.getDate()}日 ${DAYS[now.getDay()]}曜日`}
      </small>
      <b className={styles.clock}>
        {`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`}
      </b>
      {note && <small className={styles.note}>{note}</small>}
    </div>
  );
}
