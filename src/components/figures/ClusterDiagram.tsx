import { useT } from '../../lib/i18n'
import { Arrow, Box, Diagram, Group, Note } from './primitives'

/** PRJ-01 — three VMware VMs configured by Ansible, and the Gitea DinD CI stack. */
export function ClusterDiagram() {
  const t = useT()
  return (
    <Diagram
      id="fig-cluster"
      width={720}
      height={326}
      title={t({
        en: 'Kubernetes cluster and CI/CD topology',
        fr: 'Topologie du cluster Kubernetes et de la CI/CD',
      })}
      desc={t({
        en: 'Panel A: Ansible configures three VMware virtual machines forming a Kubernetes cluster — node 1 is the master, nodes 2 and 3 are workers. Panel B: Gitea dispatches jobs to a Gitea Runner, which uses a Docker daemon exposed as a service in a Docker-in-Docker setup; the daemon creates job environments and builds Docker images.',
        fr: 'Panneau A : Ansible configure trois machines virtuelles VMware formant un cluster Kubernetes — le nœud 1 est le master, les nœuds 2 et 3 sont des workers. Panneau B : Gitea transmet les jobs à un Gitea Runner, qui utilise un daemon Docker exposé comme service dans une architecture Docker-in-Docker ; le daemon crée les environnements des jobs et construit les images Docker.',
      })}
    >
      <Note x={20} y={26}>
        {t({ en: 'A — CLUSTER', fr: 'A — CLUSTER' })}
      </Note>
      <Box x={20} y={70} w={112} h={58} label="Ansible" sub={t({ en: 'automation', fr: 'automatisation' })} tone="strong" />
      <Arrow d="M133 99 H214" label={t({ en: 'configures', fr: 'configure' })} lx={173} ly={91} />
      <Group x={216} y={44} w={484} h={118} label={t({ en: 'VMware · 3 VMs · Kubernetes', fr: 'VMware · 3 VMs · Kubernetes' })} />
      <Box x={232} y={68} w={144} h={58} label={t({ en: 'node 1', fr: 'nœud 1' })} sub="master" tone="strong" />
      <Box x={388} y={68} w={144} h={58} label={t({ en: 'node 2', fr: 'nœud 2' })} sub="worker" />
      <Box x={544} y={68} w={144} h={58} label={t({ en: 'node 3', fr: 'nœud 3' })} sub="worker" />
      <Arrow d="M304 127 V144 H616 V127" head={false} />
      <Arrow d="M460 144 V127" head={false} />

      <line x1="20" x2="700" y1="186" y2="186" className="diagram__divider" />

      <Note x={20} y={212}>
        {t({ en: 'B — CI/CD', fr: 'B — CI/CD' })}
      </Note>
      <Box x={20} y={244} w={112} h={58} label="Gitea" sub={t({ en: 'repos · jobs', fr: 'dépôts · jobs' })} />
      <Arrow d="M133 273 H186" label="jobs" lx={160} ly={265} />
      <Box x={188} y={244} w={150} h={58} label="Gitea Runner" sub={t({ en: 'runs pipelines', fr: 'exécute les pipelines' })} />
      <Arrow d="M339 273 H402" />
      <Group x={384} y={224} w={316} h={92} label="Docker-in-Docker" />
      <Box x={404} y={244} w={124} h={58} label="dockerd" sub={t({ en: 'as a service', fr: 'comme service' })} tone="strong" />
      <Arrow d="M529 262 H554 V256 H564" />
      <Arrow d="M529 284 H554 V290 H564" />
      <Box x={566} y={238} w={120} h={30} label={t({ en: 'job envs', fr: 'env. de jobs' })} />
      <Box x={566} y={276} w={120} h={30} label={t({ en: 'images', fr: 'images' })} />
    </Diagram>
  )
}
