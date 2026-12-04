import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { useLang, useT } from '../lib/i18n'
import { formatBytes } from '../lib/format'
import { Icon } from './Icon'
import { useMounted, useNow } from '../lib/hooks'
import { buildDate } from '../lib/dates'
import './Masthead.css'

function LocalTime({ timeZone }: { timeZone: string }) {
  const mounted = useMounted()
  const now = useNow(1000, buildDate())
  if (!mounted) {
    // Prerendered placeholder; the real clock starts after hydration.
    return <span className="local-time local-time--pending">--:--:--</span>
  }
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  }).formatToParts(now)
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  return (
    <span className="local-time">
      <time dateTime={now.toISOString()}>
        {get('hour')}:{get('minute')}
        <span className="local-time__sec">:{get('second')}</span>
      </time>{' '}
      <span className="muted">{get('timeZoneName')}</span>
    </span>
  )
}

export function Masthead() {
  const t = useT()
  const lang = useLang()
  const { status, location } = profile
  const cv = __BUILD__.cv
  const base = import.meta.env.BASE_URL
  const schools = profile.education.filter((e) => e.end >= __BUILD__.updated.slice(0, 7))

  return (
    <div className="masthead" id="top">
      <div className="row masthead__top">
        <p className="m label masthead__kicker">
          <span>{t(ui.portfolio)}</span>
          <span className="muted">{__BUILD__.updated}</span>
        </p>

        <div className="c">
          <h1 className="masthead__name">
            <span>{profile.givenName}</span> <span>{profile.familyName}</span>
          </h1>
          <p className="masthead__role">{t(profile.role)}</p>
        </div>

        <div className="a masthead__status">
          <p className="label">{t(ui.status)}</p>
          <p className="status">
            <span className="status__dot" aria-hidden="true" />
            {t(status.label)}
          </p>
          <p className="masthead__seeking">{t(status.seeking)}</p>
          <p className="mono small muted">
            {t(status.duration)} · {t(ui.from)} {status.from}
          </p>
        </div>
      </div>

      <div className="row masthead__intro">
        <p className="m label" aria-hidden="true">
          <span className="muted">§</span> Intro
        </p>

        <div className="c prose">
          <p className="lede">{t(profile.intro.lede)}</p>
          {profile.intro.body.map((p, i) => (
            <p key={i}>{t(p)}</p>
          ))}
          {cv && (
            <p className="masthead__cv">
              <a className="file-link" href={`${base}${cv.file}`} download>
                <span className="file-link__icon">
                  <Icon name="arrow-down" />
                </span>
                <span>
                  <span className="file-link__title">{t(ui.contact.cvLabel)}</span>
                  <span className="file-link__meta">
                    {t(ui.contact.cvLang)} · {formatBytes(cv.bytes, lang)}
                  </span>
                </span>
              </a>
            </p>
          )}
        </div>

        <dl className="a facts meta">
          <div>
            <dt>{t(ui.based)}</dt>
            <dd>
              {location.city}, {t(location.country)}
            </dd>
          </div>
          <div>
            <dt>{t(ui.localTime)}</dt>
            <dd className="mono">
              <LocalTime timeZone={location.timeZone} />
            </dd>
          </div>
          <div>
            <dt>{t(ui.studying)}</dt>
            <dd>
              {schools.map((s) => (
                <span key={s.anchor}>{s.schoolShort}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt>{t(ui.languages)}</dt>
            <dd className="mono meta__inline">
              {profile.languages.map((l) => (
                <abbr key={l.code} title={t(l.name)}>
                  {l.code}
                </abbr>
              ))}
            </dd>
          </div>
          <div>
            <dt>{t(ui.updated)}</dt>
            <dd className="mono">
              <time dateTime={__BUILD__.updated}>{__BUILD__.updated}</time>
              <span className="muted small">rev {__BUILD__.commit}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
