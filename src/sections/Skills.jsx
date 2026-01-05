import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section-y container-px">
      <h2 className="text-2xl font-bold">Habilidades</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map(s => (
          <li key={s.name} className="px-3 py-1 rounded-full border text-sm">
            {s.name} · {s.level}
          </li>
        ))}
      </ul>
    </section>
  )
}