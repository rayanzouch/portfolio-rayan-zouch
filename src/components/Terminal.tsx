import { useEffect, useRef, useState } from 'react'
import { Terminal as Prompt, X } from 'lucide-react'
import { games, introduction, LanguageProps, positions, profile, projects, qualifications, skillGroups } from './profile'

type Entry = { command: string, result: string }

function commands(fr: boolean): Record<string, string> {
  const { title, bio, status } = introduction(fr)
  return {
    whoami: [profile.name, title, profile.city, bio].join('\n'),
    status,
    experience: positions(fr).map(p => p.company + ' / ' + p.role + '\n' + p.period + ' · ' + p.city + '\n' + p.summary).join('\n\n'),
    education: qualifications(fr).map(q => [q.date, q.title, q.detail].filter(Boolean).join(' · ')).join('\n'),
    skills: skillGroups(fr).map(g => g.title + ' / ' + g.tools.join(', ')).join('\n'),
    projects: projects(fr).map(p => p.title + '\n' + p.description).join('\n\n'),
    gaming: games(fr).map(g => [g.game, g.rank, g.top, g.favorites].filter(Boolean).join(' · ')).join('\n'),
    contact: [profile.email, profile.phone, profile.github, profile.linkedin].join('\n'),
    resume: fr ? 'Téléchargement du CV…' : 'Downloading CV…',
    clear: '',
  }
}

export default function Terminal({ fr }: LanguageProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const prompt = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<Entry[]>([])
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(0)
  const [input, setInput] = useState('')
  const entries = commands(fr)
  const options = Object.keys(entries)
  const help = options.join('   ')

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [lines])

  function run(raw: string) {
    const command = raw.trim().toLowerCase()
    if (!command) return
    const unknown = fr ? 'Commande inconnue. Tape help.' : 'Unknown command. Type help.'
    const result = command === 'help' ? help : options.includes(command) ? entries[command] : unknown
    if (command === 'resume') {
      const link = document.createElement('a')
      link.href = profile.resume
      link.download = 'Resume_Rayan_ZOUCH.pdf'
      link.click()
    }
    setHistory([...history, command])
    setCursor(history.length + 1)
    setLines(command === 'clear' ? [] : [...lines, { command, result }])
    setInput('')
    prompt.current?.focus()
  }

  return (
    <>
      <button type="button" className="terminal-button" aria-label="Terminal" aria-haspopup="dialog"
        onClick={() => { dialog.current?.showModal(); prompt.current?.focus() }}>
        <Prompt size={17} aria-hidden /><span>Terminal</span>
      </button>
      <dialog ref={dialog} className="terminal" aria-labelledby="cli-title"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        <div>
          <div className="terminal-top">
            <span id="cli-title">rayan@portfolio ~</span>
            <button type="button" className="icon-button" aria-label={fr ? 'Fermer' : 'Close'} onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="output" ref={log} role="log">
            <p>{fr ? 'Choisis une commande ou tape help.' : 'Select a command or type help.'}</p>
            <div className="commands">{options.map(option => (
              <button type="button" key={option} onClick={() => run(option)}>{option}</button>
            ))}</div>
            {lines.map(({ command, result }, index) => (
              <div className="entry" key={index}><b>$ {command}</b><p>{result}</p></div>
            ))}
          </div>
          <form onSubmit={e => { e.preventDefault(); run(input) }}>
            <span aria-hidden>$</span>
            <input ref={prompt} value={input} onChange={e => setInput(e.target.value)}
              autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={fr ? 'Commande' : 'Command'}
              onKeyDown={e => {
                if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
                e.preventDefault()
                const next = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)))
                setCursor(next)
                setInput(history[next] ?? '')
              }} />
          </form>
        </div>
      </dialog>
    </>
  )
}
