import { useT } from '../../lib/i18n'
import { Arrow, Box, Diagram, Group, Note } from './primitives'

/** PRJ-02 — from source to AWS: images built in CI, infra by Terraform, EC2 and ECS targets. */
export function CloudDiagram() {
  const t = useT()
  return (
    <Diagram
      id="fig-cloud"
      width={720}
      height={318}
      title={t({
        en: 'Card game delivery pipeline on AWS',
        fr: 'Chaîne de livraison du jeu de cartes sur AWS',
      })}
      desc={t({
        en: 'Build: the Spring Boot and Angular source is built by GitHub Actions into Docker images. Infrastructure: Terraform provisions AWS. The images are deployed to EC2, configured with Ansible and Docker Compose, and in parallel to ECS.',
        fr: 'Build : le code Spring Boot et Angular est construit par GitHub Actions en images Docker. Infrastructure : Terraform provisionne AWS. Les images sont déployées sur EC2, configurée avec Ansible et Docker Compose, et en parallèle sur ECS.',
      })}
    >
      <Note x={20} y={26}>
        BUILD
      </Note>
      <Box x={20} y={44} w={150} h={58} label={t({ en: 'source', fr: 'code source' })} sub="Spring Boot · Angular" />
      <Arrow d="M171 73 H226" />
      <Box x={228} y={44} w={170} h={58} label="GitHub Actions" sub={t({ en: 'builds images', fr: 'build des images' })} tone="strong" />
      <Arrow d="M399 73 H454" />
      <Box x={456} y={44} w={150} h={58} label={t({ en: 'Docker images', fr: 'images Docker' })} sub={t({ en: 'containers', fr: 'conteneurs' })} />

      <Note x={20} y={168}>
        {t({ en: 'INFRASTRUCTURE', fr: 'INFRASTRUCTURE' })}
      </Note>
      <Box x={20} y={218} w={150} h={58} label="Terraform" sub={t({ en: 'provisions', fr: 'provisionne' })} tone="strong" />
      <Arrow d="M171 247 H222" />
      <Group x={224} y={176} w={476} h={126} label="AWS" />

      <Box x={244} y={206} w={206} h={74} label="EC2" sub="Ansible + Docker Compose" />
      <Box x={474} y={206} w={206} h={74} label="ECS" sub={t({ en: 'parallel deployment', fr: 'déploiement parallèle' })} />

      <Arrow d="M506 103 V140 H347 V204" label="deploy" lx={420} ly={133} />
      <Arrow d="M556 103 V140 H577 V204" label="CD" lx={590} ly={133} anchor="start" />
    </Diagram>
  )
}
