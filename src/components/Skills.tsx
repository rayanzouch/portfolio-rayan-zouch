import { LanguageProps, skillGroups } from './profile'

export default function Skills({ fr }: LanguageProps) {
  return (
    <section id="skills" className="wrap block" aria-labelledby="tech">
      <h2 id="tech">{fr ? 'Compétences' : 'Skills'}</h2>
      <dl className="skill-list">
        {skillGroups(fr).map(({ title, tools }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{tools.join(', ')}</dd>
          </div>
        ))}
        <div>
          <dt>{fr ? 'Langues' : 'Languages'}</dt>
          <dd>{fr ? 'Français (langue maternelle), anglais (C1), espagnol (B2)' : 'French (native), English (C1), Spanish (B2)'}</dd>
        </div>
      </dl>
    </section>
  )
}
