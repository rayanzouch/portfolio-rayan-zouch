import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Terminal from './Terminal'
import { LanguageProps, profile } from './profile'

const sections = ['home', 'experience', 'projects', 'skills', 'gaming', 'contact']

export default function Navigation({ fr, changeLanguage }: LanguageProps & { changeLanguage: () => void }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (open) firstLink.current?.focus({ preventScroll: true })
  }, [open])
  const labels = fr
    ? ['Accueil', 'Expérience', 'Projets', 'Compétences', 'Jeux vidéo', 'Contact']
    : ['Home', 'Experience', 'Projects', 'Skills', 'Gaming', 'Contact']

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id)!)
    function trackSection() {
      const current = targets.filter(el => el.getBoundingClientRect().top <= 130).pop()
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const section = bottom && window.location.hash === '#gaming' ? 'gaming' : 'contact'
      setActive(bottom ? section : current?.id ?? 'home')
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    window.addEventListener('hashchange', trackSection)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
      window.removeEventListener('hashchange', trackSection)
    }
  }, [])

  return (
    <header className="topbar" onKeyDown={e => {
      if (open && e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap nav-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>{profile.name}</a>
        <nav id="navigation" className={open ? 'menu expanded' : 'menu'} aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {sections.map((id, index) => (
            <a key={id} ref={index === 0 ? firstLink : undefined} href={'#' + id} aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}>{labels[index]}</a>
          ))}
        </nav>
        <div className="nav-tools">
          <button className="language" type="button" aria-label={fr ? 'Switch to English' : 'Passer en français'}
            onClick={() => { changeLanguage(); setOpen(false) }}>
            <span className={!fr ? 'chosen' : ''}>EN</span><span aria-hidden="true">/</span><span className={fr ? 'chosen' : ''}>FR</span>
          </button>
          <Terminal fr={fr} />
          <button type="button" className="menu-toggle icon-button" ref={menu} aria-controls="navigation"
            aria-label={open ? (fr ? 'Fermer' : 'Close menu') : 'Menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
