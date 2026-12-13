import { useRef } from 'react'
import { ArrowUpRight, Cloud, Film, Printer, X } from 'lucide-react'
import { LanguageProps, projects } from './profile'

function ProjectArt({ monitoring }: { monitoring: boolean }) {
  return (
    <div className="project-art" aria-hidden>
      {monitoring ? (
        <div className="telemetry">
          <span><Printer size={32} /></span>
          <svg viewBox="0 0 170 70" fill="none" stroke="currentColor">
            <path d="M0 35H170" strokeOpacity=".35" strokeDasharray="3 5" />
            <path d="M0 35H33L41 25L50 45L61 35H72L82 7L94 63L105 24L116 35H170" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="82" cy="7" r="3" fill="currentColor" />
          </svg>
          <span><Cloud size={35} /></span>
        </div>
      ) : (
        <div className="video-art">
          <div className="film"><Film size={34} /><i /></div>
          <div className="audio-track">
            {[10, 22, 38, 19, 50, 29, 15, 34, 45, 28, 16, 23, 49, 37, 19, 12].map((h, i) => <i key={i} style={{ height: h }} />)}
          </div>
          <div className="vertical-clip"><span /><i /><i /></div>
        </div>
      )}
    </div>
  )
}

function Project({ item, fr }: LanguageProps & { item: ReturnType<typeof projects>[number] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <article className={'project ' + item.id}>
      <ProjectArt monitoring={item.id === 'monitoring'} />
      <div className="project-info">
        <p className="category">{item.category}</p>
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {item.title}<ArrowUpRight size={24} aria-hidden />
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
      <h2 id="selected">{fr ? 'Projets' : 'Selected projects'}</h2>
      <div className="projects">
        {projects(fr).map(item => <Project item={item} fr={fr} key={item.id} />)}
      </div>
    </section>
  )
}
