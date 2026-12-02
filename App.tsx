import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, PanelLeft, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { deck, logos } from './data'
import Logo from './components/Logo'
import SlideView from './components/Slides'
import { Visual, isVideo } from './components/Gallery'
import { ease } from './components/motion'

const pad = (n: number) => String(n).padStart(2, '0')

const flat = deck.chapters.flatMap((c, chapter) => c.slides.map((slide, local) => ({ slide, chapter, local })))
const starts = deck.chapters.map((_, ci) => flat.findIndex((f) => f.chapter === ci))
const total = flat.length

const readHash = () => {
  const n = parseInt(window.location.hash.replace('#/', ''), 10)
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0
}

const slideVariants = {
  enter: (d: number) => ({ opacity: 0, y: d * 48, filter: 'blur(14px)' }),
  center: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
  exit: (d: number) => ({ opacity: 0, y: d * -48, filter: 'blur(14px)', transition: { duration: 0.45, ease } }),
}

function Ambient({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="footer-glow absolute inset-0 opacity-50" />
      <motion.div key={index} initial={{ opacity: 0.14 }} animate={{ opacity: 0.035 }} transition={{ duration: 1.1, ease }} className="absolute inset-0 overflow-hidden">
        <div className="grain absolute -inset-[60px]" />
      </motion.div>
    </div>
  )
}

const bgOf = (n: number) => {
  const s = flat[n]?.slide
  if (!s) return undefined
  if ('bg' in s && s.bg) return s.bg
  if (s.kind === 'feature') return s.image
  return undefined
}

function Backdrop({ src, photo }: { src: string; photo: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div initial={{ scale: 1.16 }} animate={{ scale: 1.02 }} transition={{ duration: 7, ease }} className="absolute inset-0">
        <Visual src={src} className="absolute inset-0 h-full w-full object-cover" />
      </motion.div>
      {photo ? (
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.55)_35%,rgba(0,0,0,0.1)_70%,rgba(0,0,0,0.35)_100%)]" />
      ) : (
        <>
          <div className="absolute inset-0 bg-ink/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_50%_50%,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.25)_60%,transparent_100%)]" />
        </>
      )}
    </div>
  )
}

function Index({ chapter, index, go, onClose }: { chapter: number; index: number; go: (n: number) => void; onClose: () => void }) {
  return (
    <div className="flex h-full w-[300px] flex-col px-6 py-7 md:px-8">
      <div className="flex items-center justify-between">
        <Logo className="h-5 w-auto" />
        <button type="button" onClick={onClose} aria-label="Fechar índice" className="rounded-full p-2 text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper">
          <X className="h-4 w-4" />
        </button>
      </div>
      <img src={logos.evento} alt={deck.name} className="mt-10 h-6 w-auto self-start opacity-90" />
      <nav aria-label="Índice" className="no-scrollbar -mx-2 mt-4 flex-1 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {deck.chapters.map((c, ci) => {
            const active = ci === chapter
            const local = active ? index - starts[ci] : 0
            return (
              <li key={ci}>
                <button type="button" onClick={() => go(starts[ci])} aria-current={active ? 'true' : undefined} className="group relative w-full cursor-pointer rounded-full text-left">
                  {!active && <span className="absolute inset-0 rounded-full bg-paper/0 transition-colors duration-300 group-hover:bg-paper/10" />}
                  {active && <motion.span layoutId="toc-active" transition={{ duration: 0.6, ease }} className="absolute inset-0 rounded-full bg-paper" />}
                  <span className={`relative flex items-center px-4 py-2.5 text-sm transition-colors duration-500 ${active ? 'text-ink' : 'text-paper/70 group-hover:text-paper'}`}>
                    <span className="mr-3 font-mono text-[9px] leading-none opacity-60">{pad(ci + 1)}</span>
                    {c.title}
                    <span className="ml-auto font-mono text-[9px] leading-none opacity-50">{c.slides.length}</span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active && c.slides.length > 1 && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <div className="flex gap-1.5 py-3 pl-[42px]">
                        {c.slides.map((_, si) => (
                          <button
                            key={si}
                            type="button"
                            aria-label={`Slide ${si + 1}`}
                            onClick={() => go(starts[ci] + si)}
                            className="group/dot flex h-4 items-center"
                          >
                            <span className={`block h-[3px] rounded-full transition-all duration-500 ease-standard ${si === local ? 'events-bar w-8' : 'w-4 bg-paper/20 group-hover/dot:bg-paper/50'}`} />
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="mt-6 space-y-1 font-mono text-[10px] text-paper/50">
        <p>← → navegar</p>
        <p>F tela cheia · I índice</p>
      </div>
    </div>
  )
}

export default function App() {
  const [[index, dir], setState] = useState<[number, number]>(() => [readHash(), 1])
  const [menu, setMenu] = useState(() => window.innerWidth >= 768)
  const [full, setFull] = useState(false)
  const wheel = useRef({ acc: 0, locked: false, timer: 0 })
  const touch = useRef<{ x: number; y: number } | null>(null)
  const current = flat[index]
  const bg = 'bg' in current.slide ? current.slide.bg : undefined

  const go = useCallback((n: number) => {
    setState((prev) => {
      const next = Math.min(Math.max(n, 0), total - 1)
      return next === prev[0] ? prev : [next, next > prev[0] ? 1 : -1]
    })
    if (window.innerWidth < 768) setMenu(false)
  }, [])

  const step = useCallback((d: number) => setState((prev) => {
    const next = Math.min(Math.max(prev[0] + d, 0), total - 1)
    return next === prev[0] ? prev : [next, d]
  }), [])

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
    else document.documentElement.requestFullscreen?.()
  }, [])

  useEffect(() => {
    ;[index + 1, index + 2, index - 1].forEach((n) => {
      const src = bgOf(n)
      if (src && !isVideo(src)) new Image().src = src
    })
  }, [index])

  useEffect(() => {
    const url = `#/${index + 1}`
    if (window.location.hash !== url) window.history.replaceState(null, '', url)
  }, [index])

  useEffect(() => {
    const onHash = () => go(readHash())
    const onFull = () => setFull(Boolean(document.fullscreenElement))
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) {
        e.preventDefault()
        step(1)
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) {
        e.preventDefault()
        step(-1)
      } else if (k === 'Home') go(0)
      else if (k === 'End') go(total - 1)
      else if (k === 'f' || k === 'F') toggleFull()
      else if (k === 'i' || k === 'I') setMenu((m) => !m)
      else if (k === 'Escape') setMenu(false)
    }
    const onWheel = (e: WheelEvent) => {
      const box = (e.target as HTMLElement | null)?.closest?.('[data-scroll]')
      if (box) {
        const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
        if (horizontal ? box.scrollWidth > box.clientWidth + 2 : box.scrollHeight > box.clientHeight + 2) return
      }
      const w = wheel.current
      window.clearTimeout(w.timer)
      w.timer = window.setTimeout(() => {
        w.locked = false
        w.acc = 0
      }, 220)
      if (w.locked) return
      w.acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(w.acc) > 40) {
        step(w.acc > 0 ? 1 : -1)
        w.locked = true
      }
    }
    window.addEventListener('hashchange', onHash)
    document.addEventListener('fullscreenchange', onFull)
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('fullscreenchange', onFull)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
    }
  }, [go, step, toggleFull])

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = touch.current
    if (!t) return
    const dx = e.changedTouches[0].clientX - t.x
    const dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-ink text-paper">
      <motion.aside
        initial={false}
        animate={{ width: menu ? 300 : 0 }}
        transition={{ duration: 0.7, ease }}
        className="absolute inset-y-0 left-0 z-40 shrink-0 overflow-hidden border-r border-paper/10 bg-ink/90 backdrop-blur-xl md:relative md:bg-ink"
      >
        <Index chapter={current.chapter} index={index} go={go} onClose={() => setMenu(false)} />
      </motion.aside>

      <main className="relative flex-1 overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <Ambient index={index} />

        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-10 md:py-7">
          <div className="flex items-center gap-4">
            <AnimatePresence initial={false}>
              {!menu && (
                <motion.button
                  type="button"
                  onClick={() => setMenu(true)}
                  aria-label="Abrir índice"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.4, ease }}
                  className="flex items-center gap-3 rounded-full bg-ink/40 py-2 pl-3 pr-4 text-sm backdrop-blur-md transition-colors hover:bg-paper/10"
                >
                  <PanelLeft className="h-4 w-4" />
                  <Logo className="h-3.5 w-auto" />
                </motion.button>
              )}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p
                key={current.chapter}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease }}
                className="text-sm text-paper/70"
              >
                <span className="mr-2 font-mono text-[10px] opacity-70">{pad(current.chapter + 1)}</span>
                {deck.chapters[current.chapter].title}
              </motion.p>
            </AnimatePresence>
          </div>
          <button type="button" onClick={toggleFull} aria-label="Tela cheia" className="rounded-full bg-ink/40 p-2.5 backdrop-blur-md transition-colors hover:bg-paper/10">
            {full ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </header>

        <AnimatePresence initial={false} custom={dir}>
          <motion.section
            key={index}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="no-scrollbar absolute inset-0 z-10 overflow-y-auto [container-type:inline-size] px-6 pb-28 pt-24 md:overflow-hidden md:px-[min(96px,6vw)] md:pb-32 md:pt-28"
          >
            {bg && <Backdrop src={bg} photo={current.slide.kind === 'photo' || current.slide.kind === 'intro'} />}
            <div className="relative h-full">
              <SlideView slide={current.slide} chapter={current.chapter} />
            </div>
          </motion.section>
        </AnimatePresence>

        <footer className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-4 px-6 pb-5 md:gap-6 md:px-10 md:pb-7">
          <div className="relative h-px flex-1 bg-paper/15">
            <motion.div
              initial={false}
              animate={{ width: `${((index + 1) / total) * 100}%` }}
              transition={{ duration: 0.8, ease }}
              className="events-bar absolute inset-y-0 left-0 h-px"
            />
          </div>
          <p className="font-mono text-xs tabular-nums text-paper/70">
            {pad(index + 1)} / {pad(total)}
          </p>
          <div className="flex gap-1 rounded-full bg-ink/40 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Anterior"
              className="rounded-full p-2.5 transition-colors hover:bg-paper/10 disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={index === total - 1}
              aria-label="Próximo"
              className="rounded-full bg-paper p-2.5 text-ink transition-colors hover:bg-[color:color-mix(in_srgb,#FFFADF_78%,#FC9C55)] disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  )
}

