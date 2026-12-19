import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowDown, MapPin, Award, Download } from 'lucide-react'
import { profile, heroSlides } from '../data'
import { MaskText, Magnetic, EASE_OUT } from './ui'

const SLIDE_MS = 6000

const fadeUp = (delay) => ({
  initial: { opacity: 0, transform: 'translateY(14px)' },
  animate: { opacity: 1, transform: 'translateY(0px)' },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
})

export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 90])
  const fade = useTransform(scrollY, [0, 500], [1, 0.3])
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = heroSlides[i]
  const next = heroSlides[(i + 1) % heroSlides.length]

  // Autoplay; hover/focus pauses it, reduced motion keeps the first slide.
  useEffect(() => {
    if (reduce || paused) return
    new Image().src = next.src // warm the cache so the crossfade never shows a blank frame
    const t = setTimeout(() => setI((k) => (k + 1) % heroSlides.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, reduce, paused, next.src])

  return (
    <section id="top" className="relative overflow-hidden px-4 pt-28 pb-24 sm:px-8 md:pt-36">
      {/* drifting aurora glows (CSS keyframes, paused for reduced motion) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <span className="aurora absolute -top-40 -left-32 size-[34rem] rounded-full bg-teal-2/20 blur-3xl" />
        <span className="aurora aurora-2 absolute top-20 right-[-10rem] size-[30rem] rounded-full bg-sage/25 blur-3xl" />
        <span className="aurora aurora-3 absolute bottom-[-12rem] left-1/3 size-[26rem] rounded-full bg-sun/20 blur-3xl" />
      </div>
      <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ opacity: fade }} className="text-center lg:text-left">
          <motion.p {...fadeUp(0)} className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-teal/20 bg-paper/70 px-3 py-1.5 text-left text-xs font-medium text-balance text-teal backdrop-blur sm:rounded-full">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-coral" /></span>
            {profile.role}
          </motion.p>
          <h1 className="font-serif text-[2.6rem] leading-[0.98] font-medium tracking-tight min-[375px]:text-5xl sm:text-7xl lg:text-8xl">
            <span className="block"><MaskText animateOnMount delay={0.1} stagger={0.08}>Evidence that</MaskText></span>
            <span className="block">
              <MaskText animateOnMount delay={0.26} stagger={0.08}>reaches</MaskText>{' '}
              <span className="text-teal italic"><MaskText animateOnMount delay={0.36}>people.</MaskText></span>
            </span>
          </h1>
          <motion.p {...fadeUp(0.6)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:mt-8 sm:text-lg lg:mx-0">
            I&rsquo;m <strong className="font-semibold text-ink">{profile.name}</strong>. {profile.tagline}
          </motion.p>
          {/* < 420px: full-width stacked buttons; then a centred row; left-aligned from lg */}
          <motion.div {...fadeUp(0.75)} className="mt-8 flex flex-col gap-3 sm:mt-10 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center min-[420px]:justify-center lg:justify-start">
            <Magnetic>
              <a href="#work" className="group inline-flex w-full items-center justify-center gap-2 rounded-full min-[420px]:w-auto bg-teal px-6 py-3.5 font-medium text-paper shadow-lg shadow-teal/20 transition-colors hover:bg-teal-2">
                Explore my work <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="inline-block w-full rounded-full min-[420px]:w-auto border border-ink/15 bg-paper/60 px-6 py-3.5 font-medium backdrop-blur transition-colors hover:border-teal hover:text-teal">Get in touch</a>
            </Magnetic>
            {profile.cv && (
              <a href={profile.cv} download className="group inline-flex items-center gap-1.5 px-2 py-3.5 font-medium text-teal underline-offset-4 hover:underline">
                <Download size={17} className="transition-transform duration-200 group-hover:translate-y-0.5" /> Download CV
              </a>
            )}
            <span className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm text-muted min-[420px]:mt-0 min-[420px]:ml-1"><MapPin size={16} /> {profile.location}</span>
          </motion.div>
        </motion.div>

        <motion.div style={{ y }} className="relative mx-auto w-full max-w-sm"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.3, delay: 0.25, ease: EASE_OUT }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[6rem] bg-paper-2 shadow-2xl shadow-teal/20">
            <AnimatePresence initial={false}>
              <motion.img key={slide.src} src={slide.src} alt={slide.alt} className="absolute inset-0 size-full object-cover object-top"
                initial={{ opacity: 0, transform: 'scale(1.03)' }} animate={{ opacity: 1, transform: 'scale(1)' }} exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 1.6, ease: 'easeInOut' }, transform: { duration: 4, ease: 'easeOut' } }} />
            </AnimatePresence>
            <div className="absolute inset-0 bg-linear-to-t from-ink/40 via-transparent" />
            <div className="absolute top-4 left-4 flex gap-1.5" role="group" aria-label="Event photos">
              {heroSlides.map((s, k) => (
                <button key={s.src} onClick={() => setI(k)} aria-label={`${s.title}, ${s.event}`} aria-current={k === i}
                  className="grid h-6 place-items-center">
                  <span className={`block h-1.5 rounded-full shadow transition-all duration-300 ${k === i ? 'w-5 bg-paper' : 'w-1.5 bg-paper/55 hover:bg-paper/80'}`} />
                </button>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, transform: 'translateX(-20px) scale(0.95)' }} animate={{ opacity: 1, transform: 'translateX(0px) scale(1)' }}
            transition={{ delay: 1.1, type: 'spring', duration: 0.6, bounce: 0.25 }}
            className="float absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-paper/90 p-4 shadow-xl backdrop-blur sm:-left-10">
            <span className="grid size-11 place-items-center rounded-xl bg-sun/30 text-ink"><Award size={22} /></span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={i} className="text-sm leading-tight"
                initial={{ opacity: 0, transform: 'translateY(6px)' }} animate={{ opacity: 1, transform: 'translateY(0px)' }} exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
                transition={{ duration: 0.7, ease: EASE_OUT }}>
                <strong className="block">{slide.title}</strong><span className="text-muted">{slide.event}</span>
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <motion.div initial={{ opacity: 0, transform: 'translateY(-12px) scale(0.95)' }} animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            transition={{ delay: 1.25, type: 'spring', duration: 0.6, bounce: 0.25 }}
            className="float float-2 absolute -top-4 -right-2 rounded-2xl bg-teal px-4 py-3 text-paper shadow-xl sm:-right-8">
            <span className="block font-serif text-2xl leading-none">BDS &rarr; MPH</span>
            <span className="text-xs text-paper/70">clinic to community</span>
          </motion.div>
        </motion.div>
      </div>
      <motion.a href="#about" aria-label="Scroll to About" {...fadeUp(1.4)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-muted uppercase md:flex">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-ink/15"><span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-coral" /></span>
      </motion.a>
    </section>
  )
}
