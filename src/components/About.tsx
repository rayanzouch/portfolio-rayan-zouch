import { BadgeCheck, GraduationCap } from 'lucide-react'
import { LanguageProps, qualifications } from './profile'

export default function About({ fr }: LanguageProps) {
  return (
    <section id="about" className="wrap block" aria-labelledby="education">
      <h2 id="education">{fr ? 'Certifications et formation' : 'Certifications & education'}</h2>
      {qualifications(fr).map(({ title, date, detail }) => (
        <div className="qualification" key={title}>
          {detail ? <GraduationCap aria-hidden /> : <BadgeCheck aria-hidden />}
          <div><h3>{title}</h3>{detail && <p>{detail}</p>}</div>
          {date && <span>{date}</span>}
        </div>
      ))}
    </section>
  )
}
