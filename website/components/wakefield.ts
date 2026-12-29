export const RAMP = " .:-=+*#%@";

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Field = {
  cols: number;
  rows: number;
  ambient: Float32Array;
  heat: Float32Array;
  rate: Float32Array;
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function createField(w: number, h: number, cellSize: number): Field {
  const cols = Math.max(1, Math.ceil(w / cellSize));
  const rows = Math.max(1, Math.ceil(h / cellSize));
  const n = cols * rows;
  const ambient = new Float32Array(n);
  const rand = mulberry32(0xa53f9c1 ^ (cols * 71 + rows));
  for (let i = 0; i < n; i++) {
    if (rand() < 0.035) ambient[i] = 0.08 + rand() * 0.14;
  }
  return {
    cols,
    rows,
    ambient,
    heat: new Float32Array(n),
    rate: new Float32Array(n).fill(1.4),
  };
}

function blot(field: Field, px: number, py: number, cellSize: number, radiusCells: number, decayRate: number) {
  const cx = px / cellSize;
  const cy = py / cellSize;
  const r = Math.max(0.6, radiusCells);
  const minGx = Math.max(0, Math.floor(cx - r));
  const maxGx = Math.min(field.cols - 1, Math.ceil(cx + r));
  const minGy = Math.max(0, Math.floor(cy - r));
  const maxGy = Math.min(field.rows - 1, Math.ceil(cy + r));
  for (let gy = minGy; gy <= maxGy; gy++) {
    for (let gx = minGx; gx <= maxGx; gx++) {
      const d = Math.hypot(gx + 0.5 - cx, gy + 0.5 - cy);
      if (d > r) continue;
      const falloff = 1 - d / r;
      const idx = gy * field.cols + gx;
      if (falloff > field.heat[idx]!) {
        field.heat[idx] = falloff;
        field.rate[idx] = decayRate;
      }
    }
  }
}

export function stamp(
  field: Field,
  fx: number | null,
  fy: number | null,
  tx: number,
  ty: number,
  cellSize: number,
  speed: number,
) {
  // first move (no previous point, or degenerate same-point call): source fallback
  if (fx == null || fy == null || (fx === tx && fy === ty)) {
    blot(field, tx, ty, cellSize, 1.4, 0.9);
    return;
  }
  const radiusCells = clamp(2.4 / (1 + speed * 1.6), 0.6, 2.6);
  const decayRate = clamp(0.7 + speed * 0.55, 0.6, 2.2);
  const dx = tx - fx;
  const dy = ty - fy;
  const dist = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(dist / (cellSize * 0.5)));
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    blot(field, fx + dx * t, fy + dy * t, cellSize, radiusCells, decayRate);
  }
}

export function decay(field: Field, dt: number): boolean {
  let any = false;
  for (let i = 0; i < field.heat.length; i++) {
    if (field.heat[i]! > 0) {
      field.heat[i] = Math.max(0, field.heat[i]! - field.rate[i]! * dt);
      if (field.heat[i]! > 0) any = true;
    }
  }
  return any;
}
