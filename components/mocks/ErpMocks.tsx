import type { CSSProperties } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Icon } from '../Icons';
import { nb } from '@/components/ui';

/** Inbound RFQ e-mail turning into a structured ERP record — the ERP.aero centrepiece. */
export function EmailFlowMock({ compact }: { compact?: boolean }) {
  const { t } = useLanguage();
  const m = t.mock.erp;

  return (
    <div className={`em${compact ? ' em--compact' : ''}`}>
      <div className="em-mail">
        <div className="em-mail-top">
          <span className="em-avatar">
            <Icon name="mail" />
          </span>
          <div>
            <p className="em-from">{m.from}</p>
            <p className="em-subject">{nb(m.subject)}</p>
          </div>
        </div>
        <p className="em-line">{m.greeting}</p>
        <div className="em-tokens">
          {m.tokens.map((tk, i) => (
            <p key={tk.k} style={{ '--n': i } as CSSProperties}>
              <span>{tk.k}</span>
              <mark>{tk.v}</mark>
            </p>
          ))}
        </div>
        <span className="em-attach">
          <Icon name="doc" />
          {m.attachment}
        </span>
      </div>

      <div className="em-flow" aria-hidden>
        <span className="em-flow-line" />
        <span className="em-flow-chip">
          <Icon name="spark" />
        </span>
        <span className="em-flow-label">{m.parsing}</span>
        <span className="em-flow-line" />
      </div>

      <div className="em-record">
        <div className="em-record-top">
          <p className="em-record-title">{m.recordTitle}</p>
          <span className="chip chip--violet">
            <Icon name="spark" style={{ width: 12, height: 12 }} />
            {m.aiBadge}
          </span>
        </div>
        <dl className="em-fields">
          {m.fields.map((f, i) => (
            <div key={f.k} style={{ '--n': i } as CSSProperties}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="em-toast">
          <Icon name="bell" />
          {m.toast}
        </p>
      </div>
    </div>
  );
}

/** ELIA assistant exchange. */
export function EliaMock() {
  const { t } = useLanguage();
  const m = t.mock.erp;
  return (
    <div className="elia">
      <div className="elia-top">
        <span className="elia-mark">
          <Icon name="spark" />
        </span>
        <div>
          <p className="elia-name">ELIA</p>
          <p className="elia-sub">{m.eliaSub}</p>
        </div>
      </div>
      <p className="elia-q">{m.eliaQ}</p>
      <div className="elia-a">
        <p>{m.eliaA}</p>
        <ul>
          {m.eliaPoints.map((p) => (
            <li key={p.k}>
              <span>{p.k}</span>
              <b>{p.v}</b>
            </li>
          ))}
        </ul>
      </div>
      <p className="elia-note">
        <Icon name="shield" />
        {m.eliaNote}
      </p>
    </div>
  );
}
