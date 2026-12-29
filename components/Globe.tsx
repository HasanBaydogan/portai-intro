import { useEffect, useRef } from 'react';
import { angleBetween, isLand, slerp, toVec, type Vec3 } from '@/lib/geo';

type RouteKind = 'trade' | 'air';
type Route = { to: [number, number]; kind: RouteKind; code: string };

/** Routes fan out from Türkiye to major trade and aviation hubs (illustrative). */
const ORIGIN: [number, number] = [41.0, 28.98];
const ROUTES: Route[] = [
  { to: [40.64, -73.78], kind: 'trade', code: 'JFK' },
  { to: [51.47, -0.45], kind: 'air', code: 'LHR' },
  { to: [50.03, 8.56], kind: 'trade', code: 'FRA' },
  { to: [25.25, 55.36], kind: 'air', code: 'DXB' },
  { to: [1.36, 103.99], kind: 'air', code: 'SIN' },
  { to: [31.14, 121.8], kind: 'trade', code: 'PVG' },
  { to: [-23.43, -46.47], kind: 'trade', code: 'GRU' },
  { to: [-26.13, 28.24], kind: 'trade', code: 'JNB' },
  { to: [19.09, 72.87], kind: 'trade', code: 'BOM' },
  { to: [25.79, -80.29], kind: 'air', code: 'MIA' },
  { to: [35.55, 139.78], kind: 'air', code: 'HND' },
  { to: [6.58, 3.32], kind: 'trade', code: 'LOS' },
];

const COLORS: Record<RouteKind, string> = {
  trade: '112, 200, 255',
  air: '255, 190, 92',
};

const RAD = Math.PI / 180;
const ARC_STEPS = 56;
const VIEW_LON = 22;
const VIEW_LAT = 22;

type Arc = {
  kind: RouteKind;
  code: string;
  pts: Float32Array; // xyz triples, lifted above the surface
  end: Vec3;
  period: number;
  offset: number;
};

function buildDots(): Float32Array {
  const out: number[] = [];
  const step = 1.55;
  let row = 0;
  for (let lat = -56; lat <= 82; lat += step, row++) {
    const ring = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / step));
    const shift = row % 2 ? 180 / ring : 0;
    for (let i = 0; i < ring; i++) {
      const lon = -180 + (i * 360) / ring + shift;
      if (!isLand(lat, lon)) continue;
      const v = toVec(lat, lon);
      out.push(v[0], v[1], v[2]);
    }
  }
  return new Float32Array(out);
}

function buildArcs(): Arc[] {
  const a = toVec(ORIGIN[0], ORIGIN[1]);
  return ROUTES.map((r, i) => {
    const b = toVec(r.to[0], r.to[1]);
    const lift = 0.08 + 0.2 * (angleBetween(a, b) / Math.PI);
    const pts = new Float32Array((ARC_STEPS + 1) * 3);
    for (let s = 0; s <= ARC_STEPS; s++) {
      const t = s / ARC_STEPS;
      const p = slerp(a, b, t);
      const k = 1 + lift * Math.sin(Math.PI * t);
      pts[s * 3] = p[0] * k;
      pts[s * 3 + 1] = p[1] * k;
      pts[s * 3 + 2] = p[2] * k;
    }
    return {
      kind: r.kind,
      code: r.code,
      pts,
      end: b,
      period: 5200 + ((i * 977) % 2600),
      offset: (i * 0.137 + 0.11 * (i % 3)) % 1,
    };
  });
}

type GlobeProps = {
  className?: string;
  label: string;
  originLabel: string;
};

/** Dotted, draggable canvas globe with animated routes leaving Türkiye. */
export default function Globe({ className, label, originLabel }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originRef = useRef(originLabel);
  originRef.current = originLabel;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = buildDots();
    const dotCount = dots.length / 3;
    const arcs = buildArcs();
    const origin = toVec(ORIGIN[0], ORIGIN[1]);
    const mono =
      getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() ||
      'monospace';

    // Per-dot phase: a small share of dots twinkle like live data points.
    const phase = new Float32Array(dotCount);
    for (let i = 0; i < dotCount; i++) phase[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;

    const buckets = [0, 1, 2, 3].map(() => new Float32Array(dotCount * 2));
    const counts = [0, 0, 0, 0];
    const sparks = new Float32Array(dotCount * 3);

    const stars = Array.from({ length: 110 }, (_, i) => ({
      x: Math.abs((Math.sin(i * 91.7) * 9301.13) % 1),
      y: Math.abs((Math.sin(i * 47.3) * 4973.71) % 1),
      a: 0.12 + 0.4 * Math.abs((Math.sin(i * 13.1) * 733.3) % 1),
      s: 0.6 + 2.2 * Math.abs((Math.sin(i * 7.7) * 311.7) % 1),
    }));

    let dpr = 1;
    let size = 0;
    let cx = 0;
    let cy = 0;
    let R = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.max(1, Math.round(Math.min(rect.width, rect.height)));
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      cx = (rect.width * dpr) / 2;
      cy = (rect.height * dpr) / 2;
      R = size * dpr * 0.372;
    };

    // View state
    let baseLon = VIEW_LON;
    let baseLat = VIEW_LAT;
    let velLon = 0;
    let velLat = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let cosA = 1;
    let sinA = 0;
    let cosB = 1;
    let sinB = 0;

    // Rotates a vector into view space: returns [x, y, z] with z toward the viewer.
    const proj = new Float32Array(3);
    const rotate = (x: number, y: number, z: number) => {
      const x1 = x * cosA - z * sinA;
      const z1 = x * sinA + z * cosA;
      proj[0] = x1;
      proj[1] = y * cosB - z1 * sinB;
      proj[2] = y * sinB + z1 * cosB;
    };

    const arcX = new Float32Array(ARC_STEPS + 1);
    const arcY = new Float32Array(ARC_STEPS + 1);
    const arcV = new Uint8Array(ARC_STEPS + 1);

    let stride = 1;
    let slowFrames = 0;
    let last = 0;

    const draw = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;

      // Auto sway keeps Türkiye in view; dragging adds to it and then eases home.
      const sway = reduce ? 0 : 34 * Math.sin((now / 1000) * ((2 * Math.PI) / 64));
      if (!dragging) {
        baseLon += velLon;
        baseLat += velLat;
        velLon *= 0.94;
        velLat *= 0.9;
        baseLon += (VIEW_LON - baseLon) * 0.0035 * (dt / 16);
        baseLat += (VIEW_LAT - baseLat) * 0.01 * (dt / 16);
      }
      baseLat = Math.max(-18, Math.min(58, baseLat));
      const lon = (baseLon + sway) * RAD;
      const lat = baseLat * RAD;
      cosA = Math.cos(lon);
      sinA = Math.sin(lon);
      cosB = Math.cos(lat);
      sinB = Math.sin(lat);

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(now / 900 + i * 1.7);
        ctx.fillStyle = `rgba(190, 220, 255, ${(s.a * tw).toFixed(3)})`;
        const sz = Math.max(1, Math.round(s.s * dpr * 0.7));
        ctx.fillRect(Math.round(s.x * w), Math.round(s.y * h), sz, sz);
      }

      // Atmosphere
      const glow = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.42);
      glow.addColorStop(0, 'rgba(70, 170, 245, 0.34)');
      glow.addColorStop(0.3, 'rgba(60, 150, 240, 0.13)');
      glow.addColorStop(1, 'rgba(40, 120, 230, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.42, 0, Math.PI * 2);
      ctx.fill();

      // Orbit ring — back half (drawn before the body so the globe hides it)
      const ringRx = R * 1.24;
      const ringRy = R * 0.33;
      const ringTilt = -17 * RAD;
      const orbit = ((now / 1000) * ((2 * Math.PI) / 26)) % (2 * Math.PI);
      const ringHalf = (front: boolean) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ringTilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, ringRx, ringRy, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        ctx.setLineDash([2 * dpr, 7 * dpr]);
        ctx.lineWidth = 1 * dpr;
        ctx.strokeStyle = front ? 'rgba(150, 210, 255, 0.34)' : 'rgba(150, 210, 255, 0.16)';
        ctx.stroke();
        ctx.setLineDash([]);
        // Paper plane riding the ring, echoing the AI PORT mark
        const onFront = Math.sin(orbit) > 0;
        if (onFront === front) {
          const px = ringRx * Math.cos(orbit);
          const py = ringRy * Math.sin(orbit);
          const ang = Math.atan2(ringRy * Math.cos(orbit), -ringRx * Math.sin(orbit));
          ctx.translate(px, py);
          ctx.rotate(ang);
          const u = 5.4 * dpr;
          ctx.shadowColor = 'rgba(120, 200, 255, 0.95)';
          ctx.shadowBlur = 14 * dpr;
          ctx.fillStyle = front ? 'rgba(214, 240, 255, 0.98)' : 'rgba(170, 215, 255, 0.5)';
          ctx.beginPath();
          ctx.moveTo(u * 1.9, 0);
          ctx.lineTo(-u, -u * 0.95);
          ctx.lineTo(-u * 0.45, 0);
          ctx.lineTo(-u, u * 0.95);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      };
      ringHalf(false);

      // Body
      const body = ctx.createRadialGradient(cx - R * 0.38, cy - R * 0.46, R * 0.05, cx, cy, R);
      body.addColorStop(0, 'rgba(34, 74, 132, 0.96)');
      body.addColorStop(0.42, 'rgba(12, 28, 58, 0.97)');
      body.addColorStop(1, 'rgba(4, 9, 20, 0.99)');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Land dots, batched by depth so each batch is a single fill
      counts[0] = counts[1] = counts[2] = counts[3] = 0;
      let sparkCount = 0;
      for (let i = 0; i < dotCount; i += stride) {
        rotate(dots[i * 3], dots[i * 3 + 1], dots[i * 3 + 2]);
        const z = proj[2];
        if (z <= 0.02) continue;
        const sx = cx + proj[0] * R;
        const sy = cy - proj[1] * R;
        const p = phase[i];
        if (p > 0.93 && !reduce) {
          sparks[sparkCount * 3] = sx;
          sparks[sparkCount * 3 + 1] = sy;
          sparks[sparkCount * 3 + 2] = z * (0.45 + 0.55 * Math.sin(now / 520 + p * 400));
          sparkCount++;
          continue;
        }
        const b = z > 0.72 ? 3 : z > 0.46 ? 2 : z > 0.22 ? 1 : 0;
        const arr = buckets[b];
        arr[counts[b] * 2] = sx;
        arr[counts[b] * 2 + 1] = sy;
        counts[b]++;
      }
      const dotR = Math.max(0.9 * dpr, R * 0.0052) * (stride > 1 ? 1.25 : 1);
      const alphas = [0.14, 0.3, 0.52, 0.8];
      for (let b = 0; b < 4; b++) {
        const arr = buckets[b];
        const n = counts[b];
        if (!n) continue;
        const r = dotR * (0.72 + b * 0.1);
        ctx.fillStyle = `rgba(128, 190, 250, ${alphas[b]})`;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const x = arr[i * 2];
          const y = arr[i * 2 + 1];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      for (let i = 0; i < sparkCount; i++) {
        const a = Math.max(0, sparks[i * 3 + 2]);
        ctx.fillStyle = `rgba(214, 240, 255, ${(0.25 + 0.75 * a).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sparks[i * 3], sparks[i * 3 + 1], dotR * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Limb light
      const rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rim.addColorStop(0, 'rgba(170, 220, 255, 0.75)');
      rim.addColorStop(0.5, 'rgba(90, 160, 240, 0.2)');
      rim.addColorStop(1, 'rgba(60, 120, 220, 0.04)');
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.2 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Routes
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let a = 0; a < arcs.length; a++) {
        const arc = arcs[a];
        const rgb = COLORS[arc.kind];
        for (let s = 0; s <= ARC_STEPS; s++) {
          rotate(arc.pts[s * 3], arc.pts[s * 3 + 1], arc.pts[s * 3 + 2]);
          arcX[s] = cx + proj[0] * R;
          arcY[s] = cy - proj[1] * R;
          // Lifted points stay visible past the limb unless the disc actually covers them.
          arcV[s] = proj[2] >= 0 || proj[0] * proj[0] + proj[1] * proj[1] > 1 ? 1 : 0;
        }

        // Resting path
        ctx.strokeStyle = `rgba(${rgb}, ${reduce ? 0.5 : 0.17})`;
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        let pen = false;
        for (let s = 0; s <= ARC_STEPS; s++) {
          if (!arcV[s]) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(arcX[s], arcY[s]);
          else ctx.moveTo(arcX[s], arcY[s]);
          pen = true;
        }
        ctx.stroke();

        // Travelling pulse
        const cycle = reduce ? 0.62 : ((now / arc.period + arc.offset) % 1) * 1.4;
        const head = Math.min(1, cycle);
        const tail = Math.max(0, head - 0.3);
        if (cycle <= 1.02) {
          const from = Math.floor(tail * ARC_STEPS);
          const to = Math.min(ARC_STEPS - 1, Math.floor(head * ARC_STEPS));
          for (let s = from; s <= to; s++) {
            if (!arcV[s] || !arcV[s + 1]) continue;
            const k = (s / ARC_STEPS - tail) / (head - tail + 1e-6);
            ctx.strokeStyle = `rgba(${rgb}, ${(0.05 + 0.95 * k * k).toFixed(3)})`;
            ctx.lineWidth = (0.9 + 1.5 * k) * dpr;
            ctx.beginPath();
            ctx.moveTo(arcX[s], arcY[s]);
            ctx.lineTo(arcX[s + 1], arcY[s + 1]);
            ctx.stroke();
          }
          const f = head * ARC_STEPS;
          const i0 = Math.min(ARC_STEPS - 1, Math.floor(f));
          const fr = f - i0;
          if (arcV[i0] && arcV[i0 + 1]) {
            const hx = arcX[i0] + (arcX[i0 + 1] - arcX[i0]) * fr;
            const hy = arcY[i0] + (arcY[i0 + 1] - arcY[i0]) * fr;
            ctx.fillStyle = `rgba(${rgb}, 0.16)`;
            ctx.beginPath();
            ctx.arc(hx, hy, 8 * dpr, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgba(${rgb}, 0.4)`;
            ctx.beginPath();
            ctx.arc(hx, hy, 4 * dpr, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
            ctx.beginPath();
            ctx.arc(hx, hy, 1.7 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Destination marker, with a ping when the pulse lands
        rotate(arc.end[0], arc.end[1], arc.end[2]);
        if (proj[2] > 0.05) {
          const ex = cx + proj[0] * R;
          const ey = cy - proj[1] * R;
          const depth = Math.min(1, proj[2] * 1.6);
          if (cycle > 1 && !reduce) {
            const k = (cycle - 1) / 0.4;
            ctx.strokeStyle = `rgba(${rgb}, ${((1 - k) * 0.8 * depth).toFixed(3)})`;
            ctx.lineWidth = 1.2 * dpr;
            ctx.beginPath();
            ctx.arc(ex, ey, (3 + 15 * k) * dpr, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = `rgba(${rgb}, ${(0.95 * depth).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.3 * dpr, 0, Math.PI * 2);
          ctx.fill();
          if (proj[2] > 0.32 && size > 420) {
            ctx.font = `500 ${Math.round(9.5 * dpr)}px ${mono}`;
            ctx.fillStyle = `rgba(205, 228, 255, ${(0.62 * depth).toFixed(3)})`;
            ctx.fillText(arc.code, ex + 7 * dpr, ey - 6 * dpr);
          }
        }
      }

      // Origin beacon
      rotate(origin[0], origin[1], origin[2]);
      if (proj[2] > 0) {
        const ox = cx + proj[0] * R;
        const oy = cy - proj[1] * R;
        const depth = Math.min(1, proj[2] * 1.5);
        for (let r = 0; r < 2; r++) {
          const k = reduce ? 0.45 + r * 0.3 : (now / 2400 + r * 0.5) % 1;
          ctx.strokeStyle = `rgba(255, 190, 92, ${((1 - k) * 0.75 * depth).toFixed(3)})`;
          ctx.lineWidth = 1.3 * dpr;
          ctx.beginPath();
          ctx.arc(ox, oy, (4 + 22 * k) * dpr, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(255, 190, 92, ${(0.28 * depth).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ox, oy, 8 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 214, 150, ${depth.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ox, oy, 3.4 * dpr, 0, Math.PI * 2);
        ctx.fill();
        if (size > 420) {
          ctx.font = `600 ${Math.round(10.5 * dpr)}px ${mono}`;
          ctx.fillStyle = `rgba(255, 214, 150, ${(0.95 * depth).toFixed(3)})`;
          ctx.fillText(originRef.current.toUpperCase(), ox + 11 * dpr, oy + 4 * dpr);
        }
      }

      ringHalf(true);

      // Drop to half the dots if this device cannot hold the frame rate.
      if (stride === 1 && !reduce) {
        slowFrames = dt > 30 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
        if (slowFrames > 45) stride = 2;
      }
    };

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      raf = 0;
      draw(now);
      if (visible && !reduce && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    kick();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      last = 0;
      kick();
    });
    io.observe(canvas);

    const onVisibility = () => {
      last = 0;
      kick();
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Drag to spin. Vertical touch gestures are left to the page (touch-action: pan-y).
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velLon = 0;
      velLat = 0;
      canvas.setPointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const k = (57.3 * dpr) / Math.max(1, R);
      const dLon = -(e.clientX - lastX) * k;
      const dLat = (e.clientY - lastY) * k;
      baseLon += dLon;
      baseLat += dLat;
      velLon = dLon;
      velLat = dLat;
      lastX = e.clientX;
      lastY = e.clientY;
      if (reduce) draw(performance.now());
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grab';
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label={label}
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
    />
  );
}
