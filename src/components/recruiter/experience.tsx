import { chronological, month, type Career, type Statement } from '@/content/career'

export function Claim({ item, career }: { item: Statement; career: Career }) {
  return (
    <div className="proof" id={'proof-' + item.id} tabIndex={-1}>
      <p>
        {item.kind === 'achievement' && <strong>Outcome · </strong>}
        {item.text}
      </p>
      {item.skills.length > 0 && (
        <ul aria-label="Related skills" className="related-skills">
          {item.skills.map((id) => (
            <li key={id}>{career.skills.find((s) => s.id === id)!.label}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ExperienceList({ career }: { career: Career }) {
  return (
    <section id="career" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <ol className="history">
        {chronological(career.experience).map((role) => (
          <li key={role.id}>
            <div className="period">
              <time dateTime={role.start}>{month(role.start)}</time> –{' '}
              {role.end === 'unconfirmed' ? (
                <span>End date pending</span>
              ) : role.end === 'present' ? (
                <span>Present</span>
              ) : (
                <time dateTime={role.end}>{month(role.end)}</time>
              )}
            </div>
            <h3>
              {role.title}
              {role.contract && <small>Contract</small>}
            </h3>
            {role.employer && (
              <p className="employer">
                {role.employer}
                {role.client && <span> · Client — {role.client}</span>}
              </p>
            )}
            {role.statements.map((item) => (
              <Claim key={item.id} item={item} career={career} />
            ))}
          </li>
        ))}
      </ol>
    </section>
  )
}
