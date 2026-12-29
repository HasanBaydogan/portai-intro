import { LAND_B64, LAND_H, LAND_W } from './landMask';

let bits: Uint8Array | null = null;

function landBits(): Uint8Array {
  if (bits) return bits;
  const raw = atob(LAND_B64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  bits = out;
  return out;
}

/** True when the 1° cell containing the coordinate is land. */
export function isLand(lat: number, lon: number): boolean {
  const row = Math.min(LAND_H - 1, Math.max(0, Math.floor(90 - lat)));
  const col = ((Math.floor(lon + 180) % LAND_W) + LAND_W) % LAND_W;
  const i = row * LAND_W + col;
  return ((landBits()[i >> 3] >> (i & 7)) & 1) === 1;
}

export type Vec3 = [number, number, number];

const RAD = Math.PI / 180;

/** Unit vector for a coordinate: +x east, +y north, +z toward the viewer at lon 0. */
export function toVec(lat: number, lon: number): Vec3 {
  const p = lat * RAD;
  const l = lon * RAD;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
}

/** Spherical interpolation between two unit vectors. */
export function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a;
  const s = Math.sin(omega);
  const ka = Math.sin((1 - t) * omega) / s;
  const kb = Math.sin(t * omega) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

export function angleBetween(a: Vec3, b: Vec3): number {
  return Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
}
