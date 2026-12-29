import { useEffect, useRef } from 'react';
import { isLand } from '@/lib/geo';

export const MAP = { latMax: 80, latMin: -56, lonMin: -170, lonMax: 180 };
export const MAP_RATIO = (MAP.lonMax - MAP.lonMin) / (MAP.latMax - MAP.latMin);

/** Percent position of a coordinate inside a DotMap box. */
export function mapPos(lat: number, lon: number) {
  return {
    left: `${(((lon - MAP.lonMin) / (MAP.lonMax - MAP.lonMin)) * 100).toFixed(2)}%`,
    top: `${(((MAP.latMax - lat) / (MAP.latMax - MAP.latMin)) * 100).toFixed(2)}%`,
  };
}

export type MapSpot = { lat: number; lon: number; w: number; r: number };

type Ramp = [number, number, number][];

const RAMPS: Record<string, Ramp> = {
  brand: [
    [92, 120, 168],
    [58, 142, 214],
    [86, 196, 246],
    [206, 240, 255],
  ],
  amber: [
    [112, 118, 150],
    [190, 134, 70],
    [255, 185, 80],
    [255, 232, 190],
  ],
  violet: [
    [104, 112, 160],
    [120, 108, 220],
    [160, 146, 255],
    [226, 220, 255],
  ],
};

const LEVELS = 9;

function rampColor(ramp: Ramp, t: number): string {
  const f = Math.min(0.9999, Math.max(0, t)) * (ramp.length - 1);
  const i = Math.floor(f);
  const k = f - i;
  const a = ramp[i];
  const b = ramp[i + 1];
  const alpha = 0.26 + 0.74 * Math.pow(t, 0.7);
  return `rgba(${Math.round(a[0] + (b[0] - a[0]) * k)}, ${Math.round(a[1] + (b[1] - a[1]) * k)}, ${Math.round(a[2] + (b[2] - a[2]) * k)}, ${alpha.toFixed(3)})`;
}

type DotMapProps = {
  spots: readonly MapSpot[];
  tone?: keyof typeof RAMPS;
  className?: string;
};

/** Flat dotted world map; dots brighten around the given hot spots. */
export default function DotMap({ spots, tone = 'brand', className }: DotMapProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ramp = RAMPS[tone] ?? RAMPS.brand;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const cols = Math.round(Math.min(168, Math.max(64, rect.width / 4.6)));
      const lonSpan = MAP.lonMax - MAP.lonMin;
      const latSpan = MAP.latMax - MAP.latMin;
      const rows = Math.round(cols / MAP_RATIO);
      const px = canvas.width / cols;
      const py = canvas.height / rows;
      const radius = Math.min(px, py) * 0.3;

      const paths = Array.from({ length: LEVELS }, () => new Path2D());
      for (let r = 0; r < rows; r++) {
        const lat = MAP.latMax - ((r + 0.5) * latSpan) / rows;
        const cosLat = Math.cos((lat * Math.PI) / 180);
        for (let c = 0; c < cols; c++) {
          const lon = MAP.lonMin + ((c + 0.5) * lonSpan) / cols;
          if (!isLand(lat, lon)) continue;
          let heat = 0;
          for (let s = 0; s < spots.length; s++) {
            const sp = spots[s];
            const dLat = lat - sp.lat;
            const dLon = (lon - sp.lon) * cosLat;
            const v = sp.w * Math.exp(-(dLat * dLat + dLon * dLon) / (2 * sp.r * sp.r));
            if (v > heat) heat = v;
          }
          const level = Math.min(LEVELS - 1, Math.floor(heat * LEVELS));
          const x = (c + 0.5) * px;
          const y = (r + 0.5) * py;
          const rr = radius * (0.82 + 0.5 * heat);
          paths[level].moveTo(x + rr, y);
          paths[level].arc(x, y, rr, 0, Math.PI * 2);
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let l = 0; l < LEVELS; l++) {
        ctx.fillStyle = rampColor(ramp, l / (LEVELS - 1));
        ctx.fill(paths[l]);
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [spots, tone]);

  return <canvas ref={ref} className={className} aria-hidden />;
}
