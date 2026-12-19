import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Microscope, ChartLine, Map, Megaphone, Wrench } from 'lucide-react'
import { skills } from '../data'
import { Section } from './ui'

const icons = { Microscope, ChartLine, Map, Megaphone, Wrench }

export default function Skills() {
  const [tab, setTab] = useState(0)
  const s = skills[tab]
  return (
    <Section id="skills" className="bg-ink text-paper" eyebrow="Toolkit" title={<span className="text-paper">Methods that move from <em className="text-sun">question</em> to <em className="text-sun">action</em>.</span>}>
      <div className="grid gap-8 md:grid-cols-[18rem_1fr]">
        <div role="tablist" aria-label="Skill areas" className="flex flex-wrap justify-center gap-2 md:flex-col md:flex-nowrap md:justify-start">
          {skills.map((g, i) => {
            const Icon = icons[g.icon]
            const on = tab === i
            return (
              <button key={g.group} role="tab" aria-selected={on} onClick={() => setTab(i)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-left text-sm transition md:gap-3 md:rounded-2xl md:px-4 md:py-3.5 md:text-base ${on ? 'text-ink' : 'text-paper/70 hover:text-paper'}`}>
                {on && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-sun md:rounded-2xl" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <Icon size={18} className="relative shrink-0" />
                <span className="relative font-medium whitespace-nowrap">{g.group}</span>
              </button>
            )
          })}
        </div>
        <div role="tabpanel" className="min-h-64 rounded-3xl border border-paper/10 bg-paper/5 p-5 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              <h3 className="font-serif text-2xl sm:text-3xl">{s.group}</h3>
              <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                {s.items.map((it, i) => (
                  <motion.li key={it} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                    className="rounded-full border border-paper/20 px-3.5 py-1.5 text-sm text-paper/90 sm:px-4 sm:py-2 sm:text-base transition hover:border-sun hover:bg-sun hover:text-ink">
                    {it}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
