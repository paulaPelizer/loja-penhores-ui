import React from 'react'

export default function Navbar({mode, onToggle, cartCount, onCartToggle}){
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-3 border-b border-[var(--border)] backdrop-blur-[6px] bg-[color-mix(in_oklab,var(--bg),transparent_0%)]" role="banner" aria-label="Barra de navegação">
      <div className="flex gap-2 items-center font-bold" aria-label="Loja de Penhores">
        <span aria-hidden="true">🛍️</span>
        <span>Loja de Penhores</span>
      </div>
      <div className="flex gap-2">
        <button className="border border-[var(--border)] rounded-full px-3 py-2 transition hover:shadow-card dark:hover:shadow-cardDark" onClick={onToggle} aria-pressed={mode==='dark'} aria-label="Alternar tema">
          {mode==='dark' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className="border border-[var(--border)] rounded-full px-3 py-2 inline-flex items-center gap-2" onClick={onCartToggle} aria-haspopup="dialog" aria-expanded="true" aria-label={`Carrinho com ${cartCount} itens`}>
          <span className="w-2 h-2 rounded-full bg-[var(--primary)]" aria-hidden="true"></span>
          <span>Carrinho ({cartCount})</span>
        </button>
      </div>
    </header>
  )
}
