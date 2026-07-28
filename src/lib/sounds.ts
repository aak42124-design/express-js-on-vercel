// Tiny Web Audio API sound effects for correct/wrong feedback.
// Falls back silently if AudioContext is unavailable.

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    return ctx;
  } catch { return null; }
}

function playTone(
  freqs: number[],
  durations: number[],
  type: OscillatorType,
  gainPeak: number
) {
  const ac = getCtx();
  if (!ac) return;
  let t = ac.currentTime + 0.01;
  freqs.forEach((freq, i) => {
    const dur = durations[i] ?? 0.12;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(gainPeak, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur);
    t += dur * 0.7;
  });
}

export function playCorrect() {
  playTone([523, 659, 784], [0.12, 0.12, 0.18], "sine", 0.18);
}

export function playWrong() {
  playTone([350, 280], [0.15, 0.2], "sawtooth", 0.12);
}

export function playPerfect() {
  playTone([523, 659, 784, 1047], [0.1, 0.1, 0.1, 0.25], "sine", 0.2);
}
