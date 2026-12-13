import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { LanguageProps, profile } from './profile'

export default function Contact({ fr }: LanguageProps) {
  const [feedback, setFeedback] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback(fr ? 'Copié' : 'Copied')
    } catch {
      setFeedback(fr ? 'Sélectionne l’adresse pour la copier.' : 'Select the email address to copy it.')
    }
    window.setTimeout(() => setFeedback(''), 2400)
  }

  return (
    <section id="contact" className="contact" aria-labelledby="connect">
      <div className="wrap">
        <h2 id="connect">Contact</h2>
        <p>{fr ? 'Je cherche un CDI en cloud, en infrastructure ou en réseaux. Le plus simple pour me joindre, c’est par mail.' : 'I’m looking for a full-time role in cloud, infrastructure or networking. Email is the best way to reach me.'}</p>
        <div className="email">
          <a href={'mailto:' + profile.email}>{profile.email} <ArrowUpRight aria-hidden /></a>
          <button type="button" className="icon-button" onClick={copyEmail} aria-label={fr ? 'Copier l’adresse e-mail' : 'Copy email address'}>
            {feedback && feedback.length < 10 ? <Check /> : <Copy />}
          </button>
          <span role="status">{feedback}</span>
        </div>
        <div className="contact-links">
          <a href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden /></a>
        </div>
      </div>
    </section>
  )
}
