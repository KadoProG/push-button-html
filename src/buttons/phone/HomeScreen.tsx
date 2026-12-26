import styles from './HomeScreen.module.css';

/** アプリのアイコンの色。上の16個が並び、下の4個がドックに入る */
const APPS = [
  '#34c759', '#ff9f0a', '#0a84ff', '#ff453a',
  '#5e5ce6', '#ffd60a', '#30b0c7', '#ff6482',
  '#8e8e93', '#64d2ff', '#bf5af2', '#ac8e68',
  '#ff375f', '#32ade6', '#a2845e', '#63e6be',
];
const DOCK = ['#34c759', '#0a84ff', '#f2f2f7', '#ff9f0a'];

const icon = (color: string) => ({
  background: `linear-gradient(160deg, color-mix(in srgb, ${color}, #fff 35%), ${color})`,
});

/** アイコンの並ぶホーム画面 */
export function HomeScreen() {
  return (
    <div className={styles.home}>
      <div className={styles.grid}>
        {APPS.map((color, i) => (
          <i key={i} style={icon(color)} />
        ))}
      </div>
      <div className={styles.dock}>
        {DOCK.map((color, i) => (
          <i key={i} style={icon(color)} />
        ))}
      </div>
    </div>
  );
}
