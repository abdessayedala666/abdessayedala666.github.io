import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { formatBytes, pad2 } from '../lib/format'
import { useLang, useT } from '../lib/i18n'
import { Icon } from './Icon'
import { Section } from './Section'
import './Contact.css'

function CopyButton({ value }: { value: string }) {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable (insecure context, permissions): the mailto link still works.
    }
  }

  return (
    <>
      <button
        type="button"
        className={`copy${copied ? ' is-copied' : ''}`}
        onClick={copy}
        aria-label={t(ui.contact.copyLabel)}
      >
        <Icon name={copied ? 'check' : 'copy'} />
        <span aria-hidden="true">{copied ? t(ui.contact.copied) : t(ui.contact.copy)}</span>
      </button>
      <span className="sr-only" role="status">
        {copied ? t(ui.contact.copiedLabel) : ''}
      </span>
    </>
  )
}

export function Contact() {
  const t = useT()
  const lang = useLang()
  const { email, phone, links } = profile.contact
  const cv = __BUILD__.cv
  const base = import.meta.env.BASE_URL
  const count = 1 + (phone ? 1 : 0) + links.length

  return (
    <Section id="contact" meta={`${pad2(count)} ${t(ui.channels)}`}>
      <div className="row contact">
        <div className="c">
          <p className="contact__lead">{t(ui.contact.lead)}</p>

          <ul className="channels">
            <li>
              <span className="channels__kind label">{t(ui.contact.email)}</span>
              <a className="channels__value" href={`mailto:${email}`}>
                {email}
              </a>
              <span className="channels__action">
                <CopyButton value={email} />
              </span>
            </li>
            {phone && (
              <li>
                <span className="channels__kind label">{t(ui.contact.phone)}</span>
                <a className="channels__value" href={phone.href}>
                  {phone.display}
                </a>
                <span className="channels__action" />
              </li>
            )}
            {links.map((l) => (
              <li key={l.href}>
                <span className="channels__kind label">{l.label}</span>
                <a className="channels__value ext" href={l.href} target="_blank" rel="noopener noreferrer me">
                  {l.handle}
                  <Icon name="arrow-up-right" />
                  <span className="sr-only"> ({t(ui.contact.opensNew)})</span>
                </a>
                <span className="channels__action" />
              </li>
            ))}
            {cv && (
              <li>
                <span className="channels__kind label">{t(ui.contact.cv)}</span>
                <a className="channels__value" href={`${base}${cv.file}`} download>
                  {t(ui.contact.cvLabel)}
                  <Icon name="arrow-down" />
                </a>
                <span className="channels__action mono small muted">
                  PDF · {formatBytes(cv.bytes, lang)}
                </span>
              </li>
            )}
          </ul>
        </div>

        <dl className="a facts">
          <div>
            <dt>{t(ui.based)}</dt>
            <dd>
              {profile.location.city}, {t(profile.location.country)}
            </dd>
          </div>
          <div>
            <dt>{t(ui.status)}</dt>
            <dd>
              <span className="status">
                <span className="status__dot status__dot--small" aria-hidden="true" />
                {t(profile.status.label)}
              </span>
              <span className="mono small muted">
                {t(ui.from)} {profile.status.from}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}
