import type { ReactNode } from 'react'

interface StatusMessageProps {
  title: string
  message: string
  tone?: 'neutral' | 'error'
  action?: ReactNode
}

export default function StatusMessage({ title, message, tone = 'neutral', action }: StatusMessageProps) {
  const isError = tone === 'error'
  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`rounded-2xl border border-dashed p-10 text-center ${
        isError ? 'border-rose-500/40 bg-rose-500/5' : 'border-white/15'
      }`}
    >
      <h3 className="font-serif text-xl font-semibold text-stone-50">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-stone-400">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
