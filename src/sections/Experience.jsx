import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-y container-px">
      <h2 className="text-2xl font-bold">Experiência</h2>
      <div className="mt-4 space-y-4">
        {experience.map((e, i) => (
          <article key={i} className="rounded-xl border p-4">
            <h3 className="font-semibold">{e.role} · {e.company}</h3>
            <p className="text-sm opacity-70">{e.period}</p>
            <ul className="list-disc pl-5 mt-2 text-sm">
              {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}