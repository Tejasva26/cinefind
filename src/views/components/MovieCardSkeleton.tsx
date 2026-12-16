export default function MovieCardSkeleton() {
  return (
    <div aria-hidden className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
      <div className="aspect-[2/3] bg-white/5" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-3/4 rounded bg-white/10" />
        <div className="h-4 w-1/3 rounded bg-white/5" />
      </div>
    </div>
  )
}
