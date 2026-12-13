import { Cloud, Network, Code2, ShieldCheck } from 'lucide-react'
import { LanguageProps, skillGroups } from './profile'

const icons = [Cloud, Network, Code2, ShieldCheck]

export default function Skills({ fr }: LanguageProps) {
  return (
    <section id="skills" className="wrap block" aria-labelledby="tech">
      <h2 id="tech">{fr ? 'Compétences' : 'Skills'}</h2>
      <div className="skill-grid">
        {skillGroups(fr).map(({ title, tools }, index) => {
          const Icon = icons[index]
          return (
            <div key={title}>
              <Icon size={28} aria-hidden />
              <h3>{title}</h3>
              <ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </div>
          )
        })}
      </div>
      <p className="languages">
        {fr ? 'Français (langue maternelle)  ·  Anglais (C1)  ·  Espagnol (B2)' : 'French (native)  ·  English (C1)  ·  Spanish (B2)'}
      </p>
    </section>
  )
}
