'use client';

import { FormEvent, useState } from 'react';
import { submitCareerForm, submitContactForm } from '@/lib/formsApi';
import { Icon } from './Icons';

type Status = 'idle' | 'sending' | 'ok' | 'err';

function FormActions({
  status,
  error,
  labels,
}: {
  status: Status;
  error: string;
  labels: { submit: string; sending: string; success: string; error: string };
}) {
  return (
    <div className="form-actions">
      <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? labels.sending : labels.submit}
        <Icon name="arrow" className="arr" />
      </button>
      <p className="form-live" role="status" aria-live="polite">
        {status === 'ok' && (
          <span className="form-status form-status--ok">
            <Icon name="check" />
            {labels.success}
          </span>
        )}
        {status === 'err' && (
          <span className="form-status form-status--err">{error || labels.error}</span>
        )}
      </p>
    </div>
  );
}

type ContactLabels = {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  submit: string;
  success: string;
  error: string;
  sending: string;
};

type CareerLabels = ContactLabels & {
  role: string;
  note: string;
  cv: string;
  cvHint: string;
};

export function ContactForm({ labels, defaultSubject }: { labels: ContactLabels; defaultSubject?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      await submitContactForm({
        type: 'CONTACT',
        name: String(fd.get('name') || ''),
        email: String(fd.get('email') || ''),
        phone: String(fd.get('phone') || '') || undefined,
        company: String(fd.get('company') || '') || undefined,
        subject: String(fd.get('subject') || '') || defaultSubject,
        message: String(fd.get('message') || ''),
      });
      setStatus('ok');
      form.reset();
    } catch (err) {
      setStatus('err');
      setError(err instanceof Error ? err.message : labels.error);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} aria-busy={status === 'sending'}>
      <div className="form-grid">
        <label className="field">
          <span>{labels.name}</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>{labels.email}</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          <span>{labels.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="field">
          <span>{labels.company}</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label className="field field--full">
          <span>{labels.subject}</span>
          <input name="subject" defaultValue={defaultSubject} />
        </label>
        <label className="field field--full">
          <span>{labels.message}</span>
          <textarea name="message" rows={5} required />
        </label>
      </div>
      <FormActions status={status} error={error} labels={labels} />
    </form>
  );
}

export function CareerForm({ labels }: { labels: CareerLabels }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const cv = fd.get('cv');
    if (!(cv instanceof File) || !cv.name.toLowerCase().endsWith('.pdf')) {
      setStatus('err');
      setError(labels.cvHint);
      return;
    }
    setStatus('sending');
    setError('');
    try {
      await submitCareerForm({
        type: 'CAREER',
        name: String(fd.get('name') || ''),
        email: String(fd.get('email') || ''),
        phone: String(fd.get('phone') || '') || undefined,
        subject: String(fd.get('role') || ''),
        message: String(fd.get('note') || '') || undefined,
        cv,
      });
      setStatus('ok');
      form.reset();
    } catch (err) {
      setStatus('err');
      setError(err instanceof Error ? err.message : labels.error);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} aria-busy={status === 'sending'}>
      <div className="form-grid">
        <label className="field">
          <span>{labels.name}</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>{labels.email}</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          <span>{labels.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="field">
          <span>{labels.role}</span>
          <input name="role" required />
        </label>
        <label className="field field--full">
          <span>{labels.note}</span>
          <textarea name="note" rows={4} />
        </label>
        <label className="field field--full">
          <span>{labels.cv}</span>
          <input name="cv" type="file" accept="application/pdf,.pdf" required />
          <small>{labels.cvHint}</small>
        </label>
      </div>
      <FormActions status={status} error={error} labels={labels} />
    </form>
  );
}
