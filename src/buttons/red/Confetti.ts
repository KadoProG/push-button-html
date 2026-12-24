const COLORS = ['#ff4632', '#ffffff', '#1f9cf0', '#ff8fb8', '#3a1500'];
const PER_BURST = 124;
const MAX_PIECES = 500;
const GRAVITY = 1150;

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  spin: number;
  size: number;
  color: string;
  life: number;
  round: boolean;
};

/** 画面全体に重ねた canvas に描く紙吹雪 */
export class Confetti {
  private g: CanvasRenderingContext2D;
  private pieces: Piece[] = [];

  constructor(private canvas: HTMLCanvasElement) {
    this.g = canvas.getContext('2d')!;
    this.resize();
  }

  get active() {
    return this.pieces.length > 0;
  }

  resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = innerWidth * ratio;
    this.canvas.height = innerHeight * ratio;
    this.g.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /** origin の上のほうから、上向きに噴き出す */
  burst(origin: DOMRect) {
    const x = origin.left + origin.width / 2;
    const y = origin.top + origin.height * 0.4;
    for (let i = 0; i < PER_BURST; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.9;
      const speed = (380 + Math.random() * 420) * 1.6;
      this.pieces.push({
        x: x + Math.cos(angle) * origin.width * 0.3,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rotation: Math.random() * 6,
        spin: (Math.random() - 0.5) * 14,
        size: 7 + Math.random() * 9,
        color: COLORS[i % COLORS.length],
        life: 1.7,
        round: i % 3 === 0,
      });
    }
    this.pieces = this.pieces.slice(-MAX_PIECES);
  }

  /** dt 秒ぶん進めて描き直す */
  step(dt: number) {
    const { g } = this;
    g.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of this.pieces) p.life -= dt;
    this.pieces = this.pieces.filter((p) => p.life > 0 && p.y < innerHeight + 30);

    for (const p of this.pieces) {
      p.vy += GRAVITY * dt;
      p.vx *= 1 - dt * 0.8;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;

      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.rotation);
      g.globalAlpha = Math.min(1, p.life * 3);
      g.fillStyle = p.color;
      if (p.round) {
        g.beginPath();
        g.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
        g.fill();
      } else {
        g.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      g.restore();
    }
  }
}
