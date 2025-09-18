import React from 'react'

export default function Button({variant='solid', children, onClick, disabled, ariaBusy, ariaLabel}){
  const base = "inline-flex items-center justify-center gap-2 h-9 px-3 rounded-[10px] border transition select-none focus-visible:outline-none"
  const variants = {
    solid: "bg-[var(--primary)] text-[var(--primary-contrast)] border-transparent hover:brightness-105",
    outline: "bg-transparent border-[var(--border)] text-[var(--fg)] hover:bg-[color-mix(in_oklab,var(--primary),transparent_88%)]",
    ghost: "bg-transparent text-[var(--fg)] border-transparent hover:bg-[color-mix(in_oklab,var(--fg),transparent_92%)]",
  }
  return (
    <button
      className={`${base} ${variants[variant]}`}
      onClick={onClick}
      disabled={disabled}
      aria-busy={ariaBusy}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
