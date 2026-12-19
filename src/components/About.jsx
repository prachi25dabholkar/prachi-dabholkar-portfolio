import { GraduationCap, Sprout } from 'lucide-react'
import { profile, education, leadership, certifications } from '../data'
import { Section, Reveal, ClipImage } from './ui'

const collage = [
  // phones: 2 cols (wide lead photo, then 2x2); sm+: 3 cols (2x2 lead, wide tile on row 3)
  ['/images/hero.webp', 'Leading a community health education session', 'col-span-2 sm:row-span-2'],
  ['/images/clinic-1.webp', 'Oral screening at a dental camp', ''],
  ['/images/nhm-2.webp', 'Key-informant interview in the community', ''],
  ['/images/burns-iec-1.webp', 'Street-level burn prevention outreach', 'sm:col-span-2'],
  ['/images/burns-field-3.webp', 'Household survey for the ICMR burns study', ''],
]

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={<>A dentist who saw that the clinic <em className="text-teal">wasn&rsquo;t enough</em>.</>}>
      <div className="grid gap-14 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {profile.about.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? 'text-ink' : ''}>{p}</p></Reveal>)}
          <Reveal delay={0.25}>
            <blockquote className="mt-8 border-l-2 border-coral pl-5 font-serif text-xl leading-snug sm:text-2xl text-ink italic">
              &ldquo;Not everyone could come to me, so I learned to take health to them.&rdquo;
            </blockquote>
          </Reveal>
        </div>
        <div className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3">
          {collage.map(([src, alt, cls], i) => (
            <div key={src} className={`group overflow-hidden rounded-2xl ${cls}`}>
              <div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105">
                <ClipImage src={src} alt={alt} className="size-full" delay={i * 0.15} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-serif text-2xl"><GraduationCap className="text-coral" /> Education</h3>
          <ol className="space-y-4">
            {education.map((e, i) => (
              <li key={e.degree}>
                <Reveal delay={i * 0.08} className="group flex flex-col gap-4 rounded-2xl border border-ink/10 bg-paper p-4 transition-[border-color,box-shadow] hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5 sm:flex-row sm:items-center sm:gap-5">
                  {/* phones: full-width banner photo on top; sm+: portrait thumbnail beside the text */}
                  <img src={e.image} alt="" loading="lazy" className="aspect-[16/10] w-full shrink-0 rounded-xl object-cover object-top sm:aspect-[4/5] sm:w-32" />
                  <div>
                    <p className="text-xs font-medium tracking-wide text-coral uppercase">{e.period}</p>
                    <p className="mt-1 font-serif text-xl">{e.degree}</p>
                    <p className="text-sm text-muted">{e.school}{e.note && <span className="ml-2 inline-block rounded-full bg-sage/25 px-2 whitespace-nowrap py-0.5 text-xs text-teal">{e.note}</span>}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-serif text-2xl"><Sprout className="text-coral" /> Leadership</h3>
          <div className="space-y-4">
            {leadership.map((l, i) => (
              <Reveal key={l.title} delay={i * 0.08}>
                <div className="rounded-2xl bg-paper-2 p-5">
                  <p className="text-xs font-medium tracking-wide text-coral uppercase">{l.period}</p>
                  <p className="mt-1 font-serif text-xl">{l.title}</p>
                  <p className="text-sm font-medium text-teal">{l.org}</p>
                  <p className="mt-2 text-sm text-muted">{l.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-dashed border-ink/20 p-5">
                <p className="mb-3 text-xs font-semibold tracking-wide text-muted uppercase">Certifications</p>
                <ul className="space-y-3">
                  {certifications.map((c) => (
                    <li key={c.title} className="text-sm leading-snug">
                      <span className="block font-medium">{c.title}</span>
                      <span className="text-xs text-muted">{c.org}{c.year && ` · ${c.year}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}
