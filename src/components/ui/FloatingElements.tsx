import { memo } from 'react'

function ButterflySVG({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 44" fill="currentColor" aria-hidden="true">
      {/* Upper wings */}
      <path d="M32 22C27 9 3 4 7 19c3 8 22 5 25 3z" opacity="0.7" />
      <path d="M32 22c5-13 29-18 25-3-3 8-22 5-25 3z" opacity="0.7" />
      {/* Lower wings */}
      <path d="M32 22c-4 11-19 18-16 10 2-5 14-8 16-10z" opacity="0.45" />
      <path d="M32 22c4 11 19 18 16 10-2-5-14-8-16-10z" opacity="0.45" />
      {/* Body */}
      <ellipse cx="32" cy="22" rx="1.2" ry="6" />
    </svg>
  )
}

function SparkleSVG({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 0l1.2 8.8L20 10l-8.8 1.2L10 20l-1.2-8.8L0 10l8.8-1.2z" />
    </svg>
  )
}

export default memo(function FloatingElements() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* ── Butterflies ── */}
      <ButterflySVG className="absolute top-[14%] left-[7%]  w-16 h-10 text-rose-300/25 motion-safe:animate-float" />
      <ButterflySVG className="absolute top-[22%] right-[9%] w-12 h-8  text-blush-200/35 motion-safe:animate-float-slow motion-safe:[animation-delay:1.5s]" />
      <ButterflySVG className="absolute bottom-[18%] left-[12%] w-10 h-7 text-rose-300/20 motion-safe:animate-float motion-safe:[animation-delay:2.5s]" />
      <ButterflySVG className="absolute bottom-[28%] right-[7%] w-14 h-9 text-blush-200/28 motion-safe:animate-float-slow motion-safe:[animation-delay:0.8s]" />
      <ButterflySVG className="absolute top-[58%]  left-[4%]  w-8  h-5  text-rose-300/22 motion-safe:animate-float motion-safe:[animation-delay:3.5s]" />

      {/* ── Sparkles ── */}
      <SparkleSVG className="absolute top-[19%]    left-[28%]  w-3 h-3 text-silver-300/55 motion-safe:animate-sparkle" />
      <SparkleSVG className="absolute top-[38%]    right-[22%] w-2 h-2 text-silver-300/45 motion-safe:animate-sparkle motion-safe:[animation-delay:1s]" />
      <SparkleSVG className="absolute bottom-[42%] left-[38%]  w-4 h-4 text-silver-300/38 motion-safe:animate-sparkle motion-safe:[animation-delay:2s]" />
      <SparkleSVG className="absolute top-[68%]    right-[28%] w-3 h-3 text-rose-300/45   motion-safe:animate-sparkle motion-safe:[animation-delay:0.5s]" />
      <SparkleSVG className="absolute top-[10%]    right-[38%] w-2 h-2 text-silver-500/55 motion-safe:animate-sparkle motion-safe:[animation-delay:1.5s]" />
    </div>
  )
})
