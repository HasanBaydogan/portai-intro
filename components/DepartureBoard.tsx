import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icons';

export type BoardRow = {
  code: string;
  name: string;
  dest: string;
  gate: string;
  status: string;
  tone: string;
  href: string;
};

type BoardProps = {
  heading: string;
  headingAlt: string;
  hint: string;
  cols: { flight: string; line: string; dest: string; gate: string; status: string };
  rows: readonly BoardRow[];
  locale: string;
};

const DEST_LEN = 24;
const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVYZ0123456789';

/** One split-flap line: scrambles, then settles left to right whenever `trigger` changes. */
function Flap({ text, trigger, delay }: { text: string; trigger: number; delay: number }) {
  const target = text.padEnd(DEST_LEN, ' ').slice(0, DEST_LEN);
  const [shown, setShown] = useState(target);

  useEffect(() => {
    setShown(target);
    if (!trigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chars = Array.from(target);
    const settle = chars.map((_, i) => 320 + i * 42 + ((i * 37) % 5) * 28);
    const start = performance.now() + delay;
    let raf = 0;
    let lastStep = -1;

    const tick = (now: number) => {
      const t = now - start;
      if (t < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const step = Math.floor(t / 48);
      if (step !== lastStep) {
        lastStep = step;
        let done = true;
        const next = chars.map((ch, i) => {
          if (ch === ' ' || t >= settle[i]) return ch;
          done = false;
          return GLYPHS[(step * 3 + i * 7) % GLYPHS.length];
        });
        setShown(next.join(''));
        if (done) return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, trigger, delay]);

  // Cells are grouped by word (each word keeps its trailing gap) so that a
  // narrow board can wrap the destination between words instead of shrinking it.
  const groups = useMemo(() => {
    const chars = Array.from(target);
    const end = target.trimEnd().length;
    const out: { pad: boolean; idx: number[] }[] = [];
    let cur: number[] = [];
    for (let i = 0; i < end; i++) {
      cur.push(i);
      if (chars[i] === ' ') {
        out.push({ pad: false, idx: cur });
        cur = [];
      }
    }
    if (cur.length) out.push({ pad: false, idx: cur });
    if (end < chars.length) {
      out.push({ pad: true, idx: chars.slice(end).map((_, k) => end + k) });
    }
    return out;
  }, [target]);

  const cells = Array.from(shown);

  return (
    <span className="flap" aria-hidden>
      {groups.map((g, gi) => (
        <span className={`flap-w${g.pad ? ' flap-w--pad' : ''}`} key={gi}>
          {g.idx.map((i) => (
            <span className={`flap-c${cells[i] === ' ' ? ' is-blank' : ''}`} key={i}>
              {cells[i]}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function Row({
  row,
  index,
  play,
  cols,
}: {
  row: BoardRow;
  index: number;
  play: number;
  cols: BoardProps['cols'];
}) {
  const [nonce, setNonce] = useState(0);
  return (
    <Link
      href={row.href}
      className="board-row"
      onMouseEnter={() => setNonce((n) => n + 1)}
      aria-label={`${row.name} — ${row.dest} — ${row.status}`}
    >
      <span className="board-code" data-label={cols.flight}>
        {row.code}
      </span>
      <span className="board-name">{row.name}</span>
      <span className="board-dest">
        <Flap text={row.dest} trigger={play + nonce} delay={nonce ? 0 : index * 130} />
      </span>
      <span className="board-gate" data-label={cols.gate}>
        {row.gate}
      </span>
      <span className={`board-status board-status--${row.tone}`}>
        <span className={`dot${row.tone === 'amber' ? ' dot--pulse' : ''}`} />
        {row.status}
      </span>
      <Icon name="arrow" className="board-arrow" />
    </Link>
  );
}

/** Split-flap overview board listing every product and service line. */
export default function DepartureBoard({ heading, headingAlt, hint, cols, rows, locale }: BoardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setPlay(1);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlay(1);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    : '--:--:--';
  const date = now
    ? now
        .toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' })
        .toLocaleUpperCase(locale)
    : '';

  return (
    <div className="board" ref={ref} data-rv="scale">
      <div className="board-top">
        <span className="board-title">
          <Icon name="grid" />
          {heading}
          {headingAlt && <small>{headingAlt}</small>}
        </span>
        <span className="board-clock" aria-hidden>
          <small>{date}</small>
          {time}
        </span>
      </div>

      <div className="board-head" aria-hidden>
        <span>{cols.flight}</span>
        <span>{cols.line}</span>
        <span>{cols.dest}</span>
        <span>{cols.gate}</span>
        <span>{cols.status}</span>
        <span />
      </div>

      <div className="board-rows">
        {rows.map((row, i) => (
          <Row row={row} index={i} play={play} cols={cols} key={row.href} />
        ))}
      </div>

      <p className="board-hint">{hint}</p>
    </div>
  );
}
