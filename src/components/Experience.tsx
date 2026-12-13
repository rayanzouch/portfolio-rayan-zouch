import { Plus } from 'lucide-react'
import { LanguageProps, positions } from './profile'

export default function Experience({ fr }: LanguageProps) {
  return (
    <section id="experience" className="wrap block" aria-labelledby="career">
      <h2 id="career">{fr ? 'Mon parcours' : 'Experience'}</h2>
      <div className="positions">
        {positions(fr).map(job => (
          <details className="job" key={job.role}>
            <summary>
              <span className={'company-mark ' + job.company.toLowerCase()} aria-hidden />
              <span className="job-name">
                <strong>{job.company}</strong>
                <span>{job.role}</span>
              </span>
              <span className="job-meta">
                <span>{job.period}</span>
                <span>{job.city}, France</span>
              </span>
              <Plus className="chevron" size={20} aria-hidden />
            </summary>
            <div className="job-body">
              <p>{job.summary}</p>
              {job.details.map(item => <p key={item}>{item}</p>)}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
