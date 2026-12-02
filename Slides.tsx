import { motion } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'
import type { Card, Slide, Tone } from '../data'
import Gallery, { PlayVideo, StageCarousel, Visual, isVideo } from './Gallery'
import Logo from './Logo'
import { Letters, Reveal, Words, ease } from './motion'

const pad = (n: number) => String(n).padStart(2, '0')

function Heading({ title, sub, delay = 0 }: { title: string; sub?: string; delay?: number }) {
  return (
    <div>
      <h2 className="text-[min(56px,8cqw)] font-normal leading-[0.95] tracking-[-0.04em] md:text-[min(67px,4.6cqw)]">
        <Letters text={title} delay={delay} stagger={0.02} />
      </h2>
      {sub && (
        <Reveal delay={delay + 0.35}>
          <p className="mt-4 max-w-xl text-base text-paper/75 md:text-lg">{sub}</p>
        </Reveal>
      )}
    </div>
  )
}

function Intro({ slide }: { slide: Extract<Slide, { kind: 'intro' }> }) {
  return (
    <div className="flex min-h-full flex-col items-start justify-end md:h-full">
      <Reveal delay={1.2}>
        <p className="text-sm md:text-base">
          <span className="events-gradient">{slide.kicker}</span>
        </p>
      </Reveal>
      <Reveal delay={1.4}>
        <p className="mt-2 max-w-xl text-base text-paper/80 md:text-lg">{slide.text}</p>
      </Reveal>
      <Reveal delay={1.6} className="mt-6">
        <PlayVideo src={slide.bg} />
      </Reveal>
    </div>
  )
}

function Cover({ slide }: { slide: Extract<Slide, { kind: 'cover' }> }) {
  return (
    <div className="flex min-h-full md:h-full flex-col items-center justify-center text-center">
      <Reveal>
        <p className="text-base text-paper/75 md:text-lg">{slide.kicker}</p>
      </Reveal>
      <h1 className="mt-6 flex items-center gap-[0.25em] whitespace-nowrap font-sohne font-extrabold uppercase leading-[0.95] text-[min(240px,22cqw)] md:text-[min(240px,15cqw)]">
        {slide.logo ? (
          <motion.img
            src={slide.logo}
            alt={slide.title}
            initial={{ opacity: 0, y: 24, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="h-[0.82em] w-auto"
          />
        ) : (
          <Letters text={slide.title} delay={0.15} stagger={0.06} />
        )}
        <Letters text={slide.accent} delay={0.6} stagger={0.06} gradient />
      </h1>
      <Reveal delay={1}>
        <p className="mt-6 max-w-xl whitespace-pre-line text-base text-paper/75 md:text-xl">{slide.sub}</p>
      </Reveal>
    </div>
  )
}

function ChapterSlide({ slide, chapter }: { slide: Extract<Slide, { kind: 'chapter' }>; chapter: number }) {
  return (
    <div className="flex min-h-full md:h-full flex-col justify-end">
      <p className="font-sohne font-extrabold leading-[0.85] text-[min(260px,40cqw)] md:text-[min(340px,34vh)]">
        <Letters text={pad(chapter + 1)} gradient stagger={0.08} />
      </p>
      <h2 className="mt-4 font-sohne font-extrabold uppercase leading-[0.95] text-[min(72px,13cqw)] md:text-[min(120px,8cqw)]">
        <Letters text={slide.title} delay={0.3} stagger={0.03} />
      </h2>
      {slide.sub && (
        <Reveal delay={0.8}>
          <p className="mt-4 max-w-xl text-base text-paper/75 md:text-xl">{slide.sub}</p>
        </Reveal>
      )}
    </div>
  )
}

function Statement({ slide }: { slide: Extract<Slide, { kind: 'statement' }> }) {
  return (
    <div className="flex min-h-full md:h-full flex-col justify-center">
      <Reveal>
        <p className="mb-8 font-sohne text-[64px] leading-none text-paper/30 md:text-[96px]">“</p>
      </Reveal>
      <Words
        text={slide.text}
        delay={0.1}
        className="max-w-5xl text-[min(40px,7.5cqw)] font-normal leading-[1.08] tracking-[-0.04em] md:text-[min(64px,4.4cqw)]"
      />
      {slide.by && (
        <Reveal delay={0.4 + slide.text.split(' ').length * 0.045}>
          <p className="mt-8 text-base text-paper/75 md:text-lg">{slide.by}</p>
        </Reveal>
      )}
    </div>
  )
}

function Stats({ slide }: { slide: Extract<Slide, { kind: 'stats' }> }) {
  return (
    <div className="flex min-h-full md:h-full flex-col justify-center gap-10 md:gap-16">
      <Heading title={slide.title} />
      <div className={`grid grid-cols-2 gap-x-6 gap-y-10 ${slide.items.length === 5 ? 'md:grid-cols-5' : 'md:grid-cols-4'}`}>
        {slide.items.map((s, i) => (
          <div key={i} className="border-t border-paper/15 pt-5">
            <p className="text-[min(64px,13cqw)] font-normal leading-none tracking-[-0.04em] md:text-[min(112px,6cqw)]">
              <Letters text={s.value} delay={0.2 + i * 0.12} />
            </p>
            <Reveal delay={0.5 + i * 0.12} y={12}>
              <p className="mt-3 text-base md:text-xl">
                <span className="events-gradient">{s.label}</span>
              </p>
              {s.text && <p className="mt-2 text-sm leading-snug text-paper/75 md:text-base">{s.text}</p>}
            </Reveal>
          </div>
        ))}
      </div>
      {slide.audience && (
        <Reveal delay={0.8} y={12}>
          <div className="border-t border-paper/15 pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="text-base md:text-xl">{slide.audience.title}</p>
              <p className="text-base text-paper/80 md:text-xl">
                <span className="events-gradient mr-2 text-2xl tracking-[-0.04em] md:text-4xl">{slide.audience.highlight}</span>
                {slide.audience.highlightText}
              </p>
            </div>
            <div className="mt-4 flex h-3 w-full gap-[3px] overflow-hidden rounded-full md:h-4">
              {slide.audience.items.map((a, i) => (
                <motion.span
                  key={i}
                  initial={{ width: 0 }}
                  animate={{ width: `${a.value}%` }}
                  transition={{ duration: 1.1, ease, delay: 1 + i * 0.12 }}
                  className="block h-full shrink-0"
                  style={{ backgroundColor: ['#FF723D', '#FFFADF', '#C0260F', '#6B7280'][i % 4] }}
                />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
              {slide.audience.items.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: ['#FF723D', '#FFFADF', '#C0260F', '#6B7280'][i % 4] }} />
                  <span className="text-sm leading-snug text-paper/80 md:text-base">
                    <span className="mr-1.5 font-mono text-paper">{a.value}%</span>
                    {a.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
      {slide.note && (
        <Reveal delay={0.9}>
          <p className="max-w-2xl text-sm text-paper/70">{slide.note}</p>
        </Reveal>
      )}
    </div>
  )
}

function CardItem({ card, index, tone, dense = false, top = false }: { card: Card; index: number; tone: Tone; dense?: boolean; top?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease, delay: 0.3 + index * 0.09 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-paper/10 bg-paper/[0.03] backdrop-blur-sm ${dense ? 'p-5' : 'p-6 md:p-7'} transition-colors duration-500 ease-standard hover:border-paper/25 hover:bg-paper/[0.06]`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`font-mono text-xs ${tone === 'low' ? 'text-paper/50' : ''}`}>
          {tone === 'low' ? <>− {pad(index + 1)}</> : <span className={tone === 'high' ? 'events-gradient' : 'text-paper/70'}>{pad(index + 1)}</span>}
        </span>
        {card.tag && <span className="rounded-full border border-paper/15 px-3 py-1 text-xs text-paper/75">{card.tag}</span>}
      </div>
      {card.photo && (
        <div className="mt-6 h-24 w-24 overflow-hidden rounded-full bg-paper/[0.08] md:h-28 md:w-28">
          <img src={card.photo} alt={card.title} className="h-full w-full object-cover object-top" />
        </div>
      )}
      <h3 className={`text-xl leading-tight tracking-[-0.02em] ${dense ? 'mt-4 md:text-[min(24px,1.7cqw)]' : top ? 'mt-6 md:text-[min(30px,2.1cqw)]' : 'mt-8 md:mt-auto md:pt-6 md:text-[min(30px,2.1cqw)]'} ${tone === 'low' ? 'text-paper/85' : ''}`}>{card.title}</h3>
      {card.text && <p className={`mt-2 whitespace-pre-line leading-snug text-paper/80 ${dense ? 'text-base' : 'text-base md:text-lg'}`}>{card.text}</p>}
      {card.link && <span className="hidden md:block md:min-h-5" />}
      {card.link && (
        <a href={card.link.href} target="_blank" rel="noreferrer" className="pill relative z-10 mt-5 self-start bg-paper md:mt-auto text-ink hover:bg-[color:color-mix(in_srgb,#FFFADF_78%,#FC9C55)]">
          <MessageCircle className="h-4 w-4" />
          {card.link.label}
        </a>
      )}
      {tone === 'high' && <span className="events-bar absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-standard group-hover:scale-x-100" />}
    </motion.article>
  )
}

function Cards({ slide }: { slide: Extract<Slide, { kind: 'cards' }> }) {
  const n = slide.items.length
  const cols = n === 4 || n === 8 ? 'md:grid-cols-4' : n % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'
  return (
    <div className="flex min-h-full md:h-full flex-col justify-center gap-8 md:gap-8">
      <Heading title={slide.title} sub={slide.sub} />
      <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 ${cols}`}>
        {slide.items.map((c, i) => (
          <CardItem key={i} card={c} index={i} tone={slide.tone ?? 'neutral'} dense={n > 4 && slide.items.some((it) => it.text.length > 110)} top={slide.items.some((it) => it.photo || !it.text || it.text.includes('\n'))} />
        ))}
      </div>
    </div>
  )
}

function Split({ slide }: { slide: Extract<Slide, { kind: 'split' }> }) {
  return (
    <div className={`grid min-h-full md:h-full grid-cols-1 content-center gap-10 ${slide.image ? 'md:grid-cols-[1.5fr_1fr] md:gap-14' : 'md:grid-cols-[1fr_1.2fr] md:gap-20'}`}>
      <div className="md:self-center">
        <Heading title={slide.title} sub={slide.sub} />
        {slide.image && (
          <motion.figure
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-8 overflow-hidden rounded-2xl border border-paper/10"
          >
            <img src={slide.image} alt={slide.imageAlt ?? slide.title} className="block h-auto w-full" />
          </motion.figure>
        )}
      </div>
      <ol className="md:self-center">
        {slide.points.map((p, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 + i * 0.1 }}
            className="grid grid-cols-[48px_1fr] gap-4 border-t border-paper/15 py-5 last:border-b md:grid-cols-[64px_1fr] md:py-6"
          >
            {p.done ? (
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-paper text-ink"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
            ) : (
              <span className="font-mono text-xs leading-7 text-paper/70">{pad(i + 1)}</span>
            )}
            <div>
              <p className="text-lg tracking-[-0.02em] md:text-2xl">{p.title}</p>
              <p className="mt-1 text-base leading-snug text-paper/80 md:text-lg">{p.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Feature({ slide }: { slide: Extract<Slide, { kind: 'feature' }> }) {
  return (
    <div className={`grid min-h-full grid-cols-1 content-center items-center gap-8 md:h-full md:gap-16 ${slide.flip ? 'md:grid-cols-[1fr_1.15fr]' : 'md:grid-cols-[1.15fr_1fr]'}`}>
      {slide.images ? (
        <div className={`grid grid-cols-1 gap-3 md:gap-4 ${slide.flip ? 'md:order-2' : ''}`}>
          {slide.images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, clipPath: 'inset(10% 10% 10% 10% round 24px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
              transition={{ duration: 1.2, ease, delay: i * 0.15 }}
              className="relative aspect-[16/9] max-h-[32vh] w-full overflow-hidden rounded-3xl bg-placeholder"
            >
              <motion.img src={src} alt={slide.title} initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} className="absolute inset-0 h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>
      ) : (
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(10% 10% 10% 10% round 24px)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
        transition={{ duration: 1.2, ease }}
        className={`relative overflow-hidden rounded-3xl bg-placeholder ${slide.portrait ? 'mx-auto aspect-[3/4] h-[62vh] max-w-full' : 'aspect-[4/3] max-h-[66vh] w-full'} ${slide.flip ? 'md:order-2' : ''}`}
      >
        <motion.img
          src={slide.image}
          alt={slide.title}
          initial={{ scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>
      )}
      <div>
        {slide.kicker && (
          <Reveal>
            <p className="mb-5 text-sm">
              <span className="events-gradient">{slide.kicker}</span>
            </p>
          </Reveal>
        )}
        <h2 className="text-[min(48px,9cqw)] font-normal leading-[0.98] tracking-[-0.04em] md:text-[min(60px,3.9cqw)]">
          <Letters text={slide.title} delay={0.15} stagger={0.018} />
        </h2>
        <Reveal delay={0.45}>
          <p className="mt-5 max-w-xl text-base text-paper/75 md:text-lg">{slide.text}</p>
        </Reveal>
        {slide.caption && (
          <Reveal delay={0.55}>
            <p className="mt-3 max-w-xl text-sm text-paper/70">{slide.caption}</p>
          </Reveal>
        )}
        {slide.points && (
          <ul className="mt-8">
            {slide.points.map((p, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.6 + i * 0.08 }}
                className="grid grid-cols-[minmax(0,200px)_1fr] gap-4 border-t border-paper/15 py-3 text-base last:border-b md:text-lg"
              >
                <span>{p.title}</span>
                <span className="text-paper/80">{p.text}</span>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function Photo({ slide }: { slide: Extract<Slide, { kind: 'photo' }> }) {
  return (
    <div className="flex min-h-full flex-col justify-end md:h-full">
      {slide.kicker && (
        <Reveal delay={0.3}>
          <p className="mb-4 text-sm md:text-base">
            <span className="events-gradient">{slide.kicker}</span>
          </p>
        </Reveal>
      )}
      <h2 className="font-sohne font-extrabold uppercase leading-[0.95] text-[min(80px,15cqw)] md:text-[min(150px,10cqw)]">
        <Letters text={slide.title} delay={0.4} stagger={0.03} />
      </h2>
      <Reveal delay={0.9}>
        <p className="mt-5 max-w-2xl text-base text-paper/80 md:text-xl">{slide.text}</p>
      </Reveal>
      {isVideo(slide.bg) && (
        <Reveal delay={1.1} className="mt-8">
          <PlayVideo src={slide.bg} />
        </Reveal>
      )}
    </div>
  )
}

function Versus({ slide }: { slide: Extract<Slide, { kind: 'versus' }> }) {
  return (
    <div className="flex min-h-full flex-col justify-center gap-10 md:h-full md:gap-14">
      <Heading title={slide.title} sub={slide.sub} />
      <div className="text-sm md:text-base">
        <Reveal delay={0.25} y={12}>
          <div className="grid grid-cols-[1fr_1fr] gap-4 pb-4 md:grid-cols-[200px_1fr_1fr] md:gap-8">
            <span className="hidden md:block" />
            {slide.leftLogo ? <img src={slide.leftLogo} alt={slide.left} className="h-7 w-auto self-center justify-self-start md:h-9" /> : <span className="events-gradient w-fit">{slide.left}</span>}
            {slide.rightLogo ? <img src={slide.rightLogo} alt={slide.right} className="h-5 w-auto self-center justify-self-start opacity-70 md:h-6" /> : <span className="text-paper/70">{slide.right}</span>}
          </div>
        </Reveal>
        {slide.rows.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.35 + i * 0.08 }}
            className="grid grid-cols-[1fr_1fr] gap-x-4 gap-y-1 border-t border-paper/15 py-4 last:border-b md:grid-cols-[200px_1fr_1fr] md:gap-8 md:py-5"
          >
            <span className="col-span-2 font-mono text-xs leading-7 text-paper/70 md:col-span-1">{r.label}</span>
            <span className="text-lg tracking-[-0.02em] md:text-[min(28px,2cqw)]">{r.left}</span>
            <span className="text-lg tracking-[-0.02em] text-paper/70 md:text-[min(28px,2cqw)]">{r.right}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Mosaic({ slide }: { slide: Extract<Slide, { kind: 'mosaic' }> }) {
  return (
    <div className="flex min-h-full flex-col justify-center gap-10 md:h-full md:gap-12">
      <div>
        {slide.kicker && (
          <Reveal>
            <p className="mb-5 text-sm">
              <span className="events-gradient">{slide.kicker}</span>
            </p>
          </Reveal>
        )}
        <Heading title={slide.title} sub={slide.sub} delay={0.1} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-4">
        {slide.items.map((it, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease, delay: 0.3 + i * 0.08 }}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-placeholder">
              <Visual src={it.src} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.05]" />
            </div>
            <figcaption className="mt-3 text-base leading-snug text-paper/80">{it.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  )
}

function StageSlide({ slide }: { slide: Extract<Slide, { kind: 'stage' }> }) {
  return (
    <div className="grid min-h-full grid-cols-1 content-center items-center gap-8 md:h-full md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] md:gap-14">
      <div>
        <Reveal>
          <p className="mb-5 font-mono text-xs text-paper/70">
            {pad(slide.index + 1)} / {pad(slide.total)}
          </p>
        </Reveal>
        <h2 className="font-sohne font-extrabold uppercase leading-[0.95] text-[min(64px,13cqw)] md:text-[min(96px,6cqw)]">
          <Letters text={slide.title} delay={0.1} stagger={0.03} />
        </h2>
        <Reveal delay={0.5}>
          <p className="mt-5 max-w-sm text-base text-paper/75 md:text-lg">{slide.text}</p>
        </Reveal>
        <Reveal delay={0.7}>
          <p className="mt-6 text-sm">
            <span className="events-gradient">{slide.shots.length} fotos e vídeos</span>
          </p>
        </Reveal>
      </div>
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 24px)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
        className="min-w-0"
      >
        <StageCarousel shots={slide.shots} />
      </motion.div>
    </div>
  )
}

function Media({ slide }: { slide: Extract<Slide, { kind: 'media' }> }) {
  const video = slide.src && /\.(mp4|webm|mov)$/i.test(slide.src)
  return (
    <div className="flex min-h-full md:h-full flex-col justify-center gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 1.04, clipPath: 'inset(12% 12% 12% 12% round 24px)' }}
        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
        transition={{ duration: 1.2, ease }}
        className="relative aspect-video max-h-[58vh] w-full overflow-hidden rounded-3xl bg-placeholder"
      >
        {slide.src ? (
          video ? (
            <video src={slide.src} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <img src={slide.src} alt={slide.title} className="absolute inset-0 h-full w-full object-cover" />
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-paper/50">Imagem ou vídeo · public/midia</div>
        )}
      </motion.div>
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <h2 className="text-[min(40px,8cqw)] font-normal leading-[0.95] tracking-[-0.04em] md:text-[min(56px,3.8cqw)]">
          <Letters text={slide.title} delay={0.4} stagger={0.02} />
        </h2>
        <Reveal delay={0.7}>
          <p className="max-w-md text-base text-paper/75 md:text-right">{slide.caption}</p>
        </Reveal>
      </div>
    </div>
  )
}

function End({ slide }: { slide: Extract<Slide, { kind: 'end' }> }) {
  return (
    <div className="flex min-h-full md:h-full flex-col items-center justify-center text-center">
      <Reveal>
        <Logo outline gradient className="h-[min(120px,14cqw)] w-auto" />
      </Reveal>
      <h2 className="mt-12 font-sohne font-extrabold uppercase leading-[0.95] text-[min(160px,20cqw)] md:text-[min(180px,11cqw)]">
        <Letters text={slide.title} delay={0.3} stagger={0.05} />
      </h2>
      <Reveal delay={0.9}>
        <p className="mt-4 text-base text-paper/75 md:text-xl">{slide.sub}</p>
      </Reveal>
    </div>
  )
}

export default function SlideView({ slide, chapter }: { slide: Slide; chapter: number }) {
  switch (slide.kind) {
    case 'intro':
      return <Intro slide={slide} />
    case 'cover':
      return <Cover slide={slide} />
    case 'chapter':
      return <ChapterSlide slide={slide} chapter={chapter} />
    case 'statement':
      return <Statement slide={slide} />
    case 'stats':
      return <Stats slide={slide} />
    case 'cards':
      return <Cards slide={slide} />
    case 'split':
      return <Split slide={slide} />
    case 'feature':
      return <Feature slide={slide} />
    case 'photo':
      return <Photo slide={slide} />
    case 'versus':
      return <Versus slide={slide} />
    case 'mosaic':
      return <Mosaic slide={slide} />
    case 'gallery':
      return <Gallery title={slide.title} sub={slide.sub} items={slide.items} />
    case 'stage':
      return <StageSlide slide={slide} />
    case 'media':
      return <Media slide={slide} />
    case 'end':
      return <End slide={slide} />
  }
}

