import { useEffect, useState } from 'react'
import { Download, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react'
import { introduction, LanguageProps, profile } from './profile'

function Paris({ fr }: LanguageProps) {
  const [night, setNight] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const clock = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit',
    })
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = window.setInterval(tick, 15000)
    return () => window.clearInterval(timer)
  }, [])

  const switchView = night
    ? (fr ? 'Coucher de soleil' : 'Sunset')
    : (fr ? 'Vue de nuit' : 'Night view')

  return (
    <figure className="paris">
      <button type="button" className="city-switch" onClick={() => setNight(!night)}
        aria-label={fr ? 'Paris, changer de vue' : 'Paris, change view'} aria-pressed={night}>
        <span className={night ? 'sky night' : 'sky'} />
        <span className="caption">
          <span>{profile.city}{time && <> · <time>{time}</time></>}</span>
          <span>{night ? <Sun size={15} /> : <Moon size={15} />}{switchView}</span>
        </span>
      </button>
    </figure>
  )
}

export default function Hero({ fr }: LanguageProps) {
  const { bio } = introduction(fr)
  return (
    <section id="home" className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <h1 id="name">{fr ? 'Salut, c’est ' : 'Hi, I’m '}<span>Rayan<svg viewBox="0 0 200 13" aria-hidden>
          <path d="M3 10 Q74 -1 196 6 Q164 5 145 9" />
        </svg></span>.</h1>
        <p className="bio">{bio}</p>
        <p className="bio">
          {fr ? (
            <>Je joue aussi pas mal <a href="#gaming">en classé</a>. J’ai même codé <a className="primary" href="#projects">un bot Discord</a> pour transformer des clips Twitch en vidéos verticales.</>
          ) : (
            <>I play a lot of <a href="#gaming">ranked games</a> too. I even built a <a className="primary" href="#projects">Discord bot</a> that turns Twitch clips into vertical videos.</>
          )}
        </p>
        <div className="actions">
          <a className="secondary" href={profile.resume} download>
            <Download size={17} aria-hidden />{fr ? 'Télécharger le CV' : 'Download CV'}
          </a>
          <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href={'mailto:' + profile.email} aria-label="Email"><Mail /></a>
        </div>
      </div>
      <Paris fr={fr} />
    </section>
  )
}
