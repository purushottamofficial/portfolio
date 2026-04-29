import { type ButtonHTMLAttributes, type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export const Container = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Container(
  { className, ...props },
  ref,
) {
  return <div ref={ref} className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)} {...props} />
})

type GlowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
}

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(function GlowButton(
  { className, variant = 'primary', ...props },
  ref,
) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition will-change-transform active:scale-[0.98]'
  const primary =
    'bg-[linear-gradient(135deg,rgba(52,255,241,0.22),rgba(139,92,246,0.18),rgba(255,71,214,0.22))] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_0_30px_rgba(52,255,241,0.12)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_0_40px_rgba(255,71,214,0.16)]'
  const secondary =
    'bg-white/5 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)] hover:bg-white/8 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_0_35px_rgba(52,255,241,0.10)]'

  return (
    <button
      ref={ref}
      className={cn(base, variant === 'primary' ? primary : secondary, className)}
      {...props}
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(50%_80%_at_50%_20%,rgba(255,255,255,0.24),transparent_60%)] opacity-70" />
      {props.children}
    </button>
  )
})

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'relative rounded-2xl bg-white/[0.06] backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.10)]',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:bg-[linear-gradient(135deg,rgba(52,255,241,0.14),transparent_30%,rgba(255,71,214,0.14))] before:opacity-80',
        className,
      )}
      {...props}
    />
  )
}

export function Chip({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/90 shadow-[0_0_0_1px_rgba(255,255,255,0.10)]',
        className,
      )}
      {...props}
    />
  )
}

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--cyan))] shadow-[0_0_18px_rgba(52,255,241,0.55)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-['Syne'] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>}
    </div>
  )
}

