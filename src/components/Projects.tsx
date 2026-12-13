import { useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { LanguageProps, projects } from './profile'

function Project({ item, fr }: LanguageProps & { item: ReturnType<typeof projects>[number] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <article className={'project ' + item.id}>
      <span className="project-art" aria-hidden />
      <div className="project-info">
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {item.title}<ArrowUpRight size={20} aria-hidden />
          </button>
        </h3>
        <p>{item.description}</p>
        <ul className="tags">{item.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
      </div>
      <dialog ref={dialog} aria-labelledby={item.id} className="project-dialog"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        <div className="case">
          <button type="button" className="icon-button close" aria-label={fr ? 'Fermer' : 'Close'} onClick={() => dialog.current?.close()}><X /></button>
          <p className="category">{item.category}</p>
          <h3 id={item.id}>{item.title}</h3>
          <p>{item.story}</p>
          <ol>{item.steps.map(([name, text]) => <li key={name}><strong>{name}</strong><p>{text}</p></li>)}</ol>
        </div>
      </dialog>
    </article>
  )
}

export default function Projects({ fr }: LanguageProps) {
  return (
    <section id="projects" className="wrap block" aria-labelledby="selected">
      <h2 id="selected">{fr ? 'Mes projets' : 'Projects'}</h2>
      <div className="projects">
        {projects(fr).reverse().map(item => <Project item={item} fr={fr} key={item.id} />)}
      </div>
    </section>
  )
}
