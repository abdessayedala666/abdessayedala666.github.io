import { useState } from 'react'
import { profile } from '../content/profile'
import { ui } from '../content/ui'
import { pad2 } from '../lib/format'
import { useT } from '../lib/i18n'
import { Section } from './Section'
import './Toolkit.css'

interface Entry {
  id: string
  anchor: string
  name: string
  stack: string[]
}

/** Every experience and project, as cross-reference targets. */
function useEntries(): Entry[] {
  const t = useT()
  return [
    ...profile.experience.map((e) => ({ id: e.id, anchor: e.anchor, name: e.org, stack: e.stack })),
    ...profile.projects.map((p) => ({
      id: p.id,
      anchor: p.anchor,
      name: t(p.shortTitle),
      stack: p.stack,
    })),
  ]
}

/**
 * Skills as an index: each tool points to the entries where it was used.
 * Pointing at an entry (in the key or on a reference) highlights its tools.
 */
export function Toolkit() {
  const t = useT()
  const entries = useEntries()
  const [focus, setFocus] = useState<string | null>(null)
  const total = profile.skills.reduce((n, g) => n + g.items.length, 0)
  const refsFor = (tool: string) => entries.filter((e) => e.stack.includes(tool))

  const highlight = (id: string) => ({
    onMouseEnter: () => setFocus(id),
    onMouseLeave: () => setFocus(null),
    onFocus: () => setFocus(id),
    onBlur: () => setFocus(null),
  })

  const key = (
    <ul className="toolkit__key" aria-labelledby="toolkit-key">
      {entries.map((e) => (
        <li key={e.id}>
          <a href={`#${e.anchor}`} className={focus === e.id ? 'is-active' : undefined} {...highlight(e.id)}>
            <span className="toolkit__key-id mono">{e.id}</span>
            <span>{e.name}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <Section id="toolkit" meta={`${pad2(total)} ${t(ui.toolsCount)}`}>
      <div className="row toolkit">
        <div className="m toolkit__aside">
          <p className="label" id="toolkit-key">
            {t(ui.key)}
          </p>
          {key}
        </div>
        <div className={`w toolkit__groups${focus ? ' has-focus' : ''}`}>
          {profile.skills.map((group, gi) => (
            <section className="toolkit__group" key={gi} aria-labelledby={`tk-${gi}`}>
              <h3 className="toolkit__group-title" id={`tk-${gi}`}>
                <span className="toolkit__group-num">{pad2(gi + 1)}</span>
                <span>{t(group.group)}</span>
                {group.note && <span className="toolkit__note">{t(group.note)}</span>}
              </h3>
              <ul className="toolkit__items">
                {group.items.map((item) => {
                  const refs = refsFor(item.name)
                  const related = focus !== null && refs.some((r) => r.id === focus)
                  return (
                    <li key={item.name} className={related ? 'is-related' : undefined}>
                      <span className="toolkit__name">
                        {item.name}
                        {item.detail && <span className="toolkit__detail"> ({item.detail})</span>}
                      </span>
                      {refs.length > 0 && (
                        <span className="toolkit__refs">
                          <span className="sr-only">{t(ui.toolkit.usedIn)}: </span>
                          {refs.map((r) => (
                            <a
                              key={r.id}
                              href={`#${r.anchor}`}
                              title={r.name}
                              className={focus === r.id ? 'is-active' : undefined}
                              {...highlight(r.id)}
                            >
                              {r.id}
                            </a>
                          ))}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Section>
  )
}
