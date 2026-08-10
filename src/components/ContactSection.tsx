import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import emailjs from '@emailjs/browser';

import {
  contactChannels,
  contactFields,
  contactHeading,
  contactIntro,
  contactStatusLabels,
  easterEgg,
  profile,
  siteMeta,
  socials
} from '../data/site';
import SecretMarker from './SecretMarker';
import type { ContactChannel, ContactStatus, SecretEmoji, SocialLink } from '../types';

/* ------------------------------------------------------------------ *
 * Environment
 *
 * `import.meta.env` is not typed in this project (there is no
 * vite-env.d.ts and tsconfig does not reference "vite/client"), so it is
 * narrowed locally rather than reached for with `any`. The member
 * expressions survive the TS transform unchanged, so Vite still performs
 * its normal build-time substitution.
 *
 * Only the *presence* of each variable is ever inspected — the values are
 * never logged, rendered or put in the DOM.
 * ------------------------------------------------------------------ */

interface EmailJsEnv {
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
}

const env: EmailJsEnv | undefined = (
  import.meta as unknown as { readonly env?: EmailJsEnv }
).env;

const EMAILJS_SERVICE_ID = env?.VITE_EMAILJS_SERVICE_ID ?? '';
const EMAILJS_TEMPLATE_ID = env?.VITE_EMAILJS_TEMPLATE_ID ?? '';
const EMAILJS_PUBLIC_KEY = env?.VITE_EMAILJS_PUBLIC_KEY ?? '';

/** A misconfigured form must fail visibly, not post into the void. */
const IS_CONFIGURED =
  EMAILJS_SERVICE_ID.length > 0 &&
  EMAILJS_TEMPLATE_ID.length > 0 &&
  EMAILJS_PUBLIC_KEY.length > 0;

const STATUS_RESET_MS = 5000;

/* ------------------------------------------------------------------ *
 * Static lookups — hoisted so they are not rebuilt on every render.
 * ------------------------------------------------------------------ */

const CHANNEL_ICONS: Record<ContactChannel['kind'], LucideIcon> = {
  email: Mail,
  phone: Phone,
  location: MapPin
};

const SOCIAL_ICONS: Record<SocialLink['platform'], LucideIcon> = {
  github: Github,
  linkedin: Linkedin
};

const STATUS_ICONS: Record<ContactStatus, LucideIcon> = {
  idle: Send,
  sending: Loader2,
  success: Check,
  error: AlertTriangle
};

const SUBMIT_STATE_CLASSES: Record<ContactStatus, string> = {
  idle: 'bg-accent-solid text-white hover:bg-accent-solid-hover',
  sending: 'bg-accent-solid text-white opacity-70',
  // `text-white` clears 4.5:1 on the light tokens, `text-black` on the
  // brighter dark-theme tokens. Flat token fills only.
  success: 'bg-ok text-white dark:text-black',
  error: 'bg-danger text-white dark:text-black'
};

const AUTOCOMPLETE: Record<string, string> = {
  name: 'name',
  email: 'email',
  message: 'off'
};

const FIELD_BASE =
  'w-full rounded-sm border border-field bg-inset px-3 text-sm text-ink placeholder:text-ink-faint transition-colors duration-120 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-50';

const INLINE_LINK =
  'text-link underline decoration-line-strong underline-offset-2 transition-colors duration-120 hover:text-link-hover hover:decoration-current';

/** The one easter-egg marker that lives in this section (🚀). */
const SECRET_MARKER = easterEgg.emojis[2];

export interface ContactSectionProps {
  onEmojiClick?: (emoji: SecretEmoji) => void;
  clickedEmojis?: string[];
}

const ContactSection: React.FC<ContactSectionProps> = ({ onEmojiClick, clickedEmojis }) => {
  const markerFound = clickedEmojis?.includes(SECRET_MARKER) ?? false;
  const form = useRef<HTMLFormElement>(null);
  const resetTimer = useRef<number | null>(null);
  const isMounted = useRef(true);
  const [status, setStatus] = useState<ContactStatus>('idle');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
        resetTimer.current = null;
      }
    };
  }, []);

  /** Both terminal states must return the form to `idle` after 5s. */
  const scheduleReset = useCallback(() => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      resetTimer.current = null;
      if (isMounted.current) setStatus('idle');
    }, STATUS_RESET_MS);
  }, []);

  const sendEmail = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!form.current) return;

      if (!IS_CONFIGURED) {
        setStatus('error');
        scheduleReset();
        return;
      }

      setStatus('sending');

      emailjs
        .sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          form.current,
          EMAILJS_PUBLIC_KEY
        )
        .then(
          () => {
            if (form.current) form.current.reset();
            if (!isMounted.current) return;
            setStatus('success');
            scheduleReset();
          },
          (error: unknown) => {
            // Log the transport status only. `error.text` can echo request
            // content back, so it is deliberately not written to the console.
            const code =
              typeof error === 'object' && error !== null && 'status' in error
                ? (error as { status?: number }).status
                : undefined;
            console.error('[contact] EmailJS send failed', code ?? 'unknown');
            if (!isMounted.current) return;
            setStatus('error');
            scheduleReset();
          }
        );
    },
    [scheduleReset]
  );

  const StatusIcon = STATUS_ICONS[status];
  const isBusy = status === 'sending';

  const statusMessage =
    status === 'success'
      ? `${contactStatusLabels.success}. I will reply to the address you gave.`
      : status === 'error'
        ? IS_CONFIGURED
          ? `Message could not be sent. Email ${profile.email} instead.`
          : `The message form is not configured right now. Email ${profile.email} instead.`
        : '';

  const rowClass =
    'flex items-start gap-4 border-b border-line py-3 last:border-b-0 md:py-2';
  const keyClass =
    'flex w-20 shrink-0 items-center gap-1.5 font-mono text-2xs uppercase tracking-wide text-ink-faint sm:w-24';
  const valueClass = 'min-w-0 flex-1 break-words text-sm text-ink';

  return (
    <section id="contact" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <motion.header
          className="mb-6 md:mb-8"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
            {contactHeading}
          </p>
          <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">Get in touch</h2>
          <p className="mt-2 max-w-prose text-base text-ink-muted">
            {contactIntro}
            <SecretMarker emoji={SECRET_MARKER} onFind={onEmojiClick} found={markerFound} />
          </p>
        </motion.header>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          {/* ---------------------------------------------------------- *
           * Left pane — inspector rows
           * ---------------------------------------------------------- */}
          <div className="rounded-md border border-line bg-panel">
            <div className="flex h-9 items-center gap-2 border-b border-line bg-elevated px-3">
              <span className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                Details
              </span>
            </div>

            <div className="p-4">
              <dl>
                {contactChannels.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.kind];
                  return (
                    <div key={channel.kind} className={rowClass}>
                      <dt className={keyClass}>
                        <Icon
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {channel.label}
                      </dt>
                      <dd className={valueClass}>
                        {channel.href ? (
                          <a href={channel.href} className={INLINE_LINK}>
                            {channel.value}
                          </a>
                        ) : (
                          channel.value
                        )}
                      </dd>
                    </div>
                  );
                })}

                <div className={rowClass}>
                  <dt className={keyClass}>
                    <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    Site
                  </dt>
                  <dd className={valueClass}>
                    <a
                      href={profile.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={INLINE_LINK}
                    >
                      {siteMeta.domain}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-line pt-4">
                <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                  Profiles
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.platform];
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-line bg-elevated px-3 text-sm font-medium text-ink transition-colors duration-120 hover:border-line-strong hover:bg-hover md:h-8"
                      >
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        {social.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------- *
           * Right pane — compose window
           * ---------------------------------------------------------- */}
          <div className="rounded-md border border-line bg-panel">
            <div className="flex h-9 items-center gap-2 border-b border-line bg-elevated px-3">
              <Send className="h-3.5 w-3.5 shrink-0 text-ink-faint" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                New message
              </span>
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-4 p-4">
              {!IS_CONFIGURED && (
                <p className="rounded-sm border border-line border-l-2 border-l-warn bg-panel px-3 py-2 text-xs text-ink">
                  Sending is unavailable at the moment. Email{' '}
                  <a href={`mailto:${profile.email}`} className={INLINE_LINK}>
                    {profile.email}
                  </a>{' '}
                  and it reaches me the same way.
                </p>
              )}

              {contactFields.map((field) => {
                const id = `contact-${field.name}`;
                return (
                  <div key={field.name}>
                    <label
                      htmlFor={id}
                      className="mb-1.5 block text-2xs font-medium uppercase tracking-wide text-ink-faint"
                    >
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        id={id}
                        name={field.name}
                        rows={field.rows ?? 5}
                        required={field.required}
                        placeholder={field.placeholder}
                        disabled={isBusy}
                        className={`${FIELD_BASE} min-h-28 resize-y py-2 leading-6`}
                      />
                    ) : (
                      <input
                        id={id}
                        name={field.name}
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        autoComplete={AUTOCOMPLETE[field.name]}
                        disabled={isBusy}
                        className={`${FIELD_BASE} h-11 md:h-9`}
                      />
                    )}
                  </div>
                );
              })}

              <button
                type="submit"
                disabled={status !== 'idle'}
                aria-busy={isBusy}
                className={`inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors duration-120 disabled:cursor-not-allowed md:h-9 ${SUBMIT_STATE_CLASSES[status]}`}
              >
                <StatusIcon
                  className={`h-4 w-4 shrink-0${isBusy ? ' animate-spin' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {contactStatusLabels[status]}
              </button>

              {/* Announced to screen readers; height reserved so the panel
                  does not jump when a result arrives. */}
              <div aria-live="polite" className="min-h-4">
                {statusMessage && (
                  <p
                    className={`flex items-start gap-1.5 rounded-sm border border-line bg-panel px-3 py-2 text-xs text-ink ${
                      status === 'success' ? 'border-l-2 border-l-ok' : 'border-l-2 border-l-danger'
                    }`}
                  >
                    {status === 'success' ? (
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ok"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span className="min-w-0">{statusMessage}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
