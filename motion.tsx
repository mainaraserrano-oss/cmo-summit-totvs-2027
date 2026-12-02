import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const ease = [0.2, 0, 0, 1] as const

export function Reveal({ children, className = '', delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Letters({ text, className = '', delay = 0, stagger = 0.035, gradient = false }: { text: string; className?: string; delay?: number; stagger?: number; gradient?: boolean }) {
  let i = -1
  return (
    <span aria-label={text} className={className}>
      {text.split(' ').map((word, w, all) => (
        <span key={w} aria-hidden="true" className={`inline-block whitespace-nowrap ${gradient ? 'events-gradient' : ''}`}>
          {[...word].map((c, k) => {
            i += 1
            return (
              <motion.span
                key={k}
                className="inline-block"
                initial={{ opacity: 0, y: '0.35em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: delay + i * stagger }}
              >
                {c}
              </motion.span>
            )
          })}
          {w < all.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

export function Words({ text, className = '', delay = 0, stagger = 0.045 }: { text: string; className?: string; delay?: number; stagger?: number }) {
  return (
    <p className={className}>
      {text.split(' ').map((word, i, all) => (
        <motion.span
          key={i}
          className="inline-block whitespace-nowrap"
          initial={{ opacity: 0, filter: 'blur(12px)', color: '#FF723D' }}
          animate={{ opacity: 1, filter: 'blur(0px)', color: ['#FF723D', '#FC9C55', '#FFD9B8', '#FFFADF'] }}
          transition={{ duration: 1.2, ease, delay: delay + i * stagger, color: { duration: 1.6, delay: delay + i * stagger, times: [0, 0.3, 0.6, 1] } }}
        >
          {word}
          {i < all.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </p>
  )
}

