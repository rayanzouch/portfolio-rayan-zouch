import { ArrowUp } from 'lucide-react'
import { LanguageProps, profile } from './profile'

export default function Footer({ fr }: LanguageProps) {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#home">{fr ? 'Haut de page' : 'Back to top'} <ArrowUp size={16} aria-hidden /></a>
      </div>
    </footer>
  )
}
