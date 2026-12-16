import { groups, sources } from '@/content/career'
import type { SiteContent } from '@/content/schema'

export function Skills({ career, projects }: Pick<SiteContent, 'career' | 'projects'>) {
  const entries = sources(career, projects)
  const filters = [
    'All',
    ...(career.experience.length ? ['Experience'] : []),
    ...(career.examples.length ? ['Projects'] : []),
  ]
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Technical skills</h2>
      <p className="skill-hint">Choose a skill to see where it was used.</p>
      {filters.length === 3 && (
        <fieldset className="skill-filter">
          <legend className="sr-only">Filter skills by evidence</legend>
          {filters.map((label, i) => (
            <label key={label}>
              <input type="radio" name="evidence" value={label} defaultChecked={i === 0} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="skill-index">
        {Object.entries(groups).map(([group, label]) => {
          const skills = career.skills.filter((s) => s.group === group)
          if (!skills.length) return null
          return (
            <div className="discipline" key={group}>
              <h3>{label}</h3>
              <ul>
                {skills.map((skill) => {
                  const matches = entries.filter(({ item }) => item.skills.includes(skill.id))
                  const work = matches.find(({ item }) => !('projectId' in item))
                  const demo = matches.find(({ item }) => 'projectId' in item)
                  return (
                    <li key={skill.id}>
                      {[work, demo].map(
                        (source, i) =>
                          source && (
                            <a
                              key={source.item.id}
                              href={'#proof-' + source.item.id}
                              data-kind={i ? 'Projects' : 'Experience'}
                              aria-label={skill.label + ' — ' + source.label}
                              title={source.label}
                            >
                              {skill.label}
                              <span aria-hidden="true">↗</span>
                            </a>
                          ),
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
