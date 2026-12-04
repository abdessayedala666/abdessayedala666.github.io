import { profile } from '../content/profile'
import { ui } from '../content/ui'
import type { Project } from '../content/types'
import { pad2 } from '../lib/format'
import { useT } from '../lib/i18n'
import { experienceFigureCount } from './Experience'
import { CloudDiagram } from './figures/CloudDiagram'
import { ClusterDiagram } from './figures/ClusterDiagram'
import { Icon } from './Icon'
import { Section } from './Section'
import { Points, StackList } from './shared'
import './Projects.css'

const figures = { cluster: ClusterDiagram, cloud: CloudDiagram } as const

const figureCaptions = {
  cluster: {
    en: 'Topology — cluster provisioning (A) and the self-hosted CI runners (B).',
    fr: 'Topologie — provisionnement du cluster (A) et runners CI auto-hébergés (B).',
  },
  cloud: {
    en: 'Delivery — images built in CI, infrastructure as code, two deployment targets.',
    fr: 'Livraison — images construites en CI, infrastructure as code, deux cibles de déploiement.',
  },
}

function CaseStudy({ project, fig }: { project: Project; fig: number }) {
  const t = useT()
  const Figure = figures[project.figure]

  return (
    <article className="case" id={project.anchor} aria-labelledby={`${project.anchor}-title`}>
      <div className="row case__head">
        <div className="m case__margin">
          <p className="case__id mono">{project.id}</p>
          <p className="small muted">{t(project.kind)}</p>
        </div>
        <div className="c">
          <h3 className="case__title" id={`${project.anchor}-title`}>
            {t(project.title)}
          </h3>
          <p className="case__summary">{t(project.summary)}</p>
          <dl className="specs">
            {project.specs.map((s, i) => (
              <div key={i}>
                <dt>{t(s.key)}</dt>
                <dd>{t(s.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl className="a facts">
          <div>
            <dt>{t(ui.stack)}</dt>
            <dd>
              <StackList items={project.stack} />
            </dd>
          </div>
          {project.links.length > 0 && (
            <div>
              <dt>{t(ui.links)}</dt>
              <dd className="case__links">
                {project.links.map((l) => (
                  <a key={l.href} className="ext" href={l.href} target="_blank" rel="noopener noreferrer">
                    {t(l.label)}
                    <Icon name="arrow-up-right" />
                    <span className="sr-only"> ({t(ui.contact.opensNew)})</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="row case__figure">
        <p className="m caption__fig mono" aria-hidden="true">
          {t(ui.fig)} {fig}
        </p>
        <figure className="w figure">
          <div className="diagram-frame" tabIndex={0} role="region" aria-label={`${t(ui.fig)} ${fig}`}>
            <Figure />
          </div>
          <p className="diagram-hint mono" aria-hidden="true">
            {t(ui.scrollHint)}
          </p>
          <figcaption className="caption">
            <span className="caption__fig caption__fig--inline">
              {t(ui.fig)} {fig}
            </span>
            <span>{t(figureCaptions[project.figure])}</span>
          </figcaption>
        </figure>
      </div>

      <div className="row case__notes">
        <p className="m label">{t(ui.notes)}</p>
        <div className="c">
          <Points points={project.points} />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const t = useT()
  // Fig. 1 is the chronology, then the experience figures.
  const first = 2 + experienceFigureCount
  return (
    <Section id="projects" meta={`${pad2(profile.projects.length)} ${t(ui.projectsCount)}`}>
      {profile.projects.map((p, i) => (
        <CaseStudy key={p.id} project={p} fig={first + i} />
      ))}
    </Section>
  )
}
