let context: AudioContext | undefined;
let noise: AudioBuffer | undefined;
let enabled = true;

export function setSoundEnabled(value: boolean) {
  enabled = value;
}

/** 音を出せる状態なら AudioContext を返す。最初に鳴らすときに作る */
function getContext(): AudioContext | null {
  if (!enabled) return null;
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume().catch(() => {});
    return context;
  } catch {
    return null;
  }
}

/** だんだん小さくなって消える音量 */
function fadeOut(ac: AudioContext, start: number, length: number, volume: number) {
  const gain = ac.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  gain.connect(ac.destination);
  return gain;
}

/** 高さが from から to（Hz）へ動く音。length と delay は秒 */
export function tone(
  from: number,
  to: number,
  length: number,
  volume: number,
  type: OscillatorType = 'sine',
  delay = 0,
) {
  const ac = getContext();
  if (!ac) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  osc.connect(fadeOut(ac, start, length, volume));
  osc.start(start);
  osc.stop(start + length);
}

/** 「カチッ」という短い雑音。frequency が高いほど軽い音になる */
export function click(frequency: number, length: number, volume: number) {
  const ac = getContext();
  if (!ac) return;
  if (!noise) {
    noise = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const start = ac.currentTime;
  const source = ac.createBufferSource();
  source.buffer = noise;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.2;
  source.connect(filter).connect(fadeOut(ac, start, length, volume));
  source.start(start);
  source.stop(start + length);
}

/** 倍音を重ねたチャイム */
export function bell(frequency: number, delay = 0, length = 0.9) {
  tone(frequency, frequency, length, 0.22, 'sine', delay);
  tone(frequency * 2, frequency * 2, length * 0.5, 0.06, 'sine', delay);
}
