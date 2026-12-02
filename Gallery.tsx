import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Shot } from '../data'
import { ease } from './motion'

export const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src)

export function Visual({ src, className = '', alt = '', onClick }: { src: string; className?: string; alt?: string; onClick?: () => void }) {
  return isVideo(src) ? (
    <video src={src} autoPlay muted loop playsInline preload="metadata" onClick={onClick} className={className} />
  ) : (
    <img src={src} alt={alt} loading="lazy" draggable={false} onClick={onClick} className={className} />
  )
}

export function Lightbox({ items, index, onClose, onGo }: { items: Shot[]; index: number; onClose: () => void; onGo: (i: number) => void }) {
  const go = (d: number) => onGo((index + d + items.length) % items.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation()
      if (e.key === 'Escape') onClose()
      else if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        onGo((index + 1) % items.length)
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        onGo((index - 1 + items.length) % items.length)
      }
    }
    const onWheel = (e: WheelEvent) => e.stopPropagation()
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('wheel', onWheel, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('wheel', onWheel, true)
    }
  }, [index, items.length, onClose, onGo])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease }}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-paper backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-10 md:py-7">
        <p className="font-mono text-xs tabular-nums text-paper/70">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button type="button" aria-label="Fechar" onClick={onClose} className="rounded-full bg-paper/10 p-2.5 transition-colors hover:bg-paper/20">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.97, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.97, filter: 'blur(10px)' }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center"
          >
            <figure className="flex flex-col items-center">
              {isVideo(items[index].src) ? (
                <video src={items[index].src} autoPlay controls playsInline className="h-[68vh] w-auto max-w-[90vw] rounded-2xl object-contain" />
              ) : (
                <img src={items[index].src} alt={items[index].caption} className="h-[68vh] w-auto max-w-[90vw] rounded-2xl object-contain" />
              )}
              <figcaption className="mt-4 max-w-3xl text-center">
                <span className="block text-lg tracking-[-0.02em] md:text-2xl">
                  <span className="events-gradient">{items[index].place}</span>
                </span>
                <span className="mt-1 block text-base text-paper/80 md:text-lg">{items[index].caption}</span>
              </figcaption>
            </figure>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          aria-label="Anterior"
          onClick={(e) => {
            e.stopPropagation()
            go(-1)
          }}
          className="absolute left-4 rounded-full bg-paper/10 p-3 transition-colors hover:bg-paper/20 md:left-8"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Próxima"
          onClick={(e) => {
            e.stopPropagation()
            go(1)
          }}
          className="absolute right-4 rounded-full bg-paper p-3 text-ink transition-colors hover:bg-[color:color-mix(in_srgb,#FFFADF_78%,#FC9C55)] md:right-8"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-6 py-5 md:px-10 md:py-7" onClick={(e) => e.stopPropagation()}>
        {items.map(({ src }, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            className={`relative h-14 shrink-0 overflow-hidden rounded-lg transition-opacity duration-300 ${i === index ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
          >
            {isVideo(src) ? (
              <video src={src} muted preload="metadata" className="h-full w-auto max-w-none object-cover" />
            ) : (
              <img src={src} alt="" loading="lazy" className="h-full w-auto max-w-none object-cover" />
            )}
            {i === index && <span className="pointer-events-none absolute inset-0 rounded-lg border-2 border-paper" />}
          </button>
        ))}
      </div>
    </motion.div>,
    document.body,
  )
}

function VideoOverlay({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== ' ') e.stopPropagation()
    }
    const onWheel = (e: WheelEvent) => e.stopPropagation()
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('wheel', onWheel, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('wheel', onWheel, true)
    }
  }, [onClose])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 text-paper backdrop-blur-xl md:p-10"
      onClick={onClose}
    >
      <button type="button" aria-label="Fechar" onClick={onClose} className="absolute right-6 top-5 rounded-full bg-paper/10 p-2.5 transition-colors hover:bg-paper/20 md:right-10 md:top-7">
        <X className="h-4 w-4" />
      </button>
      <motion.video
        src={src}
        autoPlay
        controls
        playsInline
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="h-full w-full rounded-2xl object-contain"
      />
    </motion.div>,
    document.body,
  )
}

export function PlayVideo({ src, label = 'Assistir com som' }: { src: string; label?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pill group bg-paper text-ink transition-colors hover:bg-[color:color-mix(in_srgb,#FFFADF_78%,#FC9C55)]"
      >
        <Play className="h-4 w-4 fill-current" />
        {label}
      </button>
      <AnimatePresence>{open && <VideoOverlay src={src} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

export default function Gallery({ title, sub, items }: { title: string; sub?: string; items: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="flex h-full flex-col gap-6 md:gap-8">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <h2 className="text-[min(56px,8cqw)] font-normal leading-[0.95] tracking-[-0.04em] md:text-[min(67px,4.6cqw)]">{title}</h2>
        <p className="text-base text-paper/75">
          {sub} <span className="font-mono text-xs text-paper/70">{items.length} itens</span>
        </p>
      </motion.div>
      <div data-scroll className="no-scrollbar -mx-2 min-h-0 flex-1 overflow-y-auto px-2 pb-6 [mask-image:linear-gradient(to_bottom,#000_92%,transparent)]">
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-4 md:gap-y-8">
          {items.map((it, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease, delay: 0.15 + Math.min(i, 12) * 0.05 }}
              className="group text-left"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-placeholder">
                <Visual src={it.src} alt={it.caption} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 block text-base md:text-lg">
                <span className="events-gradient">{it.place}</span>
              </span>
              <span className="mt-1 block text-base leading-snug text-paper/80">{it.caption}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onGo={setOpen} />}</AnimatePresence>
    </div>
  )
}

export function StageCarousel({ shots }: { shots: Shot[] }) {
  const [[index, dir], set] = useState<[number, number]>([0, 1])
  const [open, setOpen] = useState<number | null>(null)
  const strip = useRef<HTMLDivElement>(null)
  const go = (n: number) => set(([cur]) => [(n + shots.length) % shots.length, n >= cur ? 1 : -1])
  const cur = shots[index]

  useEffect(() => {
    const el = strip.current?.children[index] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [index])

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="relative h-[50vh] w-full">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60, scale: 1.03 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.7, ease }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Visual src={cur.src} alt={cur.caption} onClick={() => setOpen(index)} className="max-h-full max-w-full cursor-zoom-in rounded-3xl object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-start justify-between gap-6">
        <AnimatePresence mode="wait">
          <motion.p key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }} className="min-w-0">
            <span className="block text-lg leading-tight tracking-[-0.02em] md:text-[min(28px,2cqw)]">
              <span className="events-gradient">{cur.place}</span>
            </span>
            <span className="mt-2 block max-w-3xl text-base leading-snug text-paper/80 md:text-lg">{cur.caption}</span>
          </motion.p>
        </AnimatePresence>
        <div className="flex shrink-0 items-center gap-3">
          <p className="font-mono text-xs tabular-nums text-paper/70">
            {String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
          </p>
          <div className="flex gap-1 rounded-full bg-ink/40 p-1 backdrop-blur-md">
            <button type="button" aria-label="Foto anterior" onClick={() => go(index - 1)} className="rounded-full p-2.5 transition-colors hover:bg-paper/10">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Próxima foto" onClick={() => go(index + 1)} className="rounded-full bg-paper p-2.5 text-ink transition-colors hover:bg-[color:color-mix(in_srgb,#FFFADF_78%,#FC9C55)]">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <div ref={strip} data-scroll className="no-scrollbar flex gap-2 overflow-x-auto">
        {shots.map((sh, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-opacity duration-300 md:h-16 md:w-24 ${i === index ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
          >
            {isVideo(sh.src) ? (
              <video src={sh.src} muted preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <img src={sh.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            )}
            {i === index && <span className="pointer-events-none absolute inset-0 rounded-lg border-2 border-paper" />}
          </button>
        ))}
      </div>
      <AnimatePresence>{open !== null && <Lightbox items={shots} index={open} onClose={() => setOpen(null)} onGo={(i) => { setOpen(i); go(i) }} />}</AnimatePresence>
    </div>
  )
}

