import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { introduction, LanguageProps, profile } from './profile'

export default function Hero({ fr }: LanguageProps) {
  const { status, title, bio } = introduction(fr)
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="meta">
            <span><i className="online" />{status}</span>
            <span><MapPin size={16} aria-hidden />{profile.city}</span>
          </div>
          <h1 id="name">{profile.name}<span>.</span></h1>
          <p className="role">{title}</p>
          <p className="bio">{bio}</p>
          <div className="actions">
            <a className="button primary" href="#projects">
              {fr ? 'Mes projets' : 'View projects'} <ArrowDown size={18} aria-hidden />
            </a>
            <a className="button secondary" href={profile.resume} download>
              {fr ? 'Télécharger le CV' : 'Download CV'} <Download size={18} aria-hidden />
            </a>
          </div>
          <div className="social">
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
            <a href={'mailto:' + profile.email} aria-label="Email"><Mail /></a>
          </div>
        </div>
        <div className="infrastructure" aria-hidden="true" />
      </div>
    </section>
  )
}
