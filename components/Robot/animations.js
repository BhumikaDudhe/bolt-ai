// Small, deliberate motion curves for the BOLT robot.
// Every helper returns a value driven by elapsed time `t` (seconds).
// Kept subtle on purpose -- BOLT should read as calm and alive, not busy.

export function breathe(t, amplitude = 0.035, speed = 1.1) {
  return Math.sin(t * speed) * amplitude;
}

export function idleHeadTilt(t) {
  return {
    x: Math.sin(t * 0.6) * 0.05,
    y: Math.sin(t * 0.35) * 0.08,
    z: Math.sin(t * 0.5) * 0.03,
  };
}

export function blink(t, lastBlinkRef) {
  // Blink roughly every 3.5-5.5s, lasting ~120ms.
  const cyclePos = t % 4.2;
  const isBlinking = cyclePos > 4.0 && cyclePos < 4.12;
  return isBlinking ? 0.08 : 1;
}

export function waveArm(t, phaseStart) {
  const local = t - phaseStart;
  if (local < 0) return { raise: 0, wave: 0 };
  const raiseIn = Math.min(local / 0.6, 1);
  const raise = easeOutBack(raiseIn);
  const waveWindow = local > 0.6 && local < 3.2;
  const wave = waveWindow ? Math.sin((local - 0.6) * 6) * 0.35 : 0;
  const lowerOut = local >= 3.2 ? Math.max(0, 1 - (local - 3.2) / 0.6) : 1;
  return { raise: raise * lowerOut, wave };
}

export function happyBounce(t) {
  const bouncePhase = t % 6;
  const inBounce = bouncePhase > 5.4 && bouncePhase < 5.9;
  if (!inBounce) return 0;
  const local = (bouncePhase - 5.4) / 0.5;
  return Math.sin(local * Math.PI) * 0.12;
}

export function mentorNod(t) {
  const phase = t % 5;
  const inNod = phase > 4.3 && phase < 4.9;
  if (!inNod) return 0;
  const local = (phase - 4.3) / 0.6;
  return Math.sin(local * Math.PI) * 0.22;
}

export function armSway(t, offset = 0) {
  return Math.sin(t * 0.8 + offset) * 0.06;
}

function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}
