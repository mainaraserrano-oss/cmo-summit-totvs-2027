import { useId } from 'react'

export default function Logo({ className = '', outline = false, gradient = false }: { className?: string; outline?: boolean; gradient?: boolean }) {
  const id = `logo-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg
      viewBox="0 0 715 250"
      overflow="visible"
      fill={outline ? 'none' : 'currentColor'}
      stroke={outline ? (gradient ? `url(#${id})` : 'currentColor') : 'none'}
      strokeWidth={outline ? (gradient ? 2 : 1) : 0}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TD"
    >
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0.5" y2="0.5" spreadMethod="reflect">
            <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1 1" dur="2.4s" repeatCount="indefinite" />
            <stop offset="0%" stopColor="#FF723D" />
            <stop offset="50%" stopColor="#FC9C55" />
            <stop offset="100%" stopColor="#FFD9B8" />
          </linearGradient>
        </defs>
      )}
      <path vectorEffect="non-scaling-stroke" d="M198.55 104.9H137.2V250H198.55V104.9Z" />
      <path vectorEffect="non-scaling-stroke" d="M706.35 84.75C702.5 76.2 697.5 68.35 691.5 61.3C689.65 59.1 661.3 28.95 661.3 28.95C643.7 10.45 619.25 0 593.7 0H379.25V61.35H586.95C600 61.35 612.5 66.7 621.55 76.15L641.8 97.45C648.2 104.85 652.05 114.45 652.05 125C652.05 135.55 648.25 145 641.95 152.35L621.5 173.85C612.5 183.3 600 188.65 586.9 188.65H379.25V250H593.65C619.2 250 643.6 239.55 661.25 221.05C661.25 221.05 689.6 190.9 691.5 188.7C697.5 181.65 702.5 173.8 706.35 165.25C711.85 153 714.95 139.35 714.95 125.05C714.95 110.75 711.9 97.1 706.35 84.8V84.75Z" />
      <path vectorEffect="non-scaling-stroke" d="M335.7 0H0V61.35H335.7V0Z" />
    </svg>
  )
}

