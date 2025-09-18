import React from 'react'
export default function Skeleton(){
  return (
    <div className="border border-[var(--border)] rounded-xl2 overflow-clip bg-[var(--card)]" role="status" aria-label="Carregando…">
      <div className="aspect-square w-full bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--fg),transparent_90%),transparent)] animate-[shimmer_1.2s_linear_infinite]" />
      <div className="p-3">
        <div className="h-3 mb-2 rounded bg-[color-mix(in_oklab,var(--fg),transparent_90%)] w-3/5"></div>
        <div className="h-3 mb-2 rounded bg-[color-mix(in_oklab,var(--fg),transparent_90%)] w-4/5"></div>
        <div className="h-3 rounded bg-[color-mix(in_oklab,var(--fg),transparent_90%)] w-2/5"></div>
      </div>
    </div>
  )
}
