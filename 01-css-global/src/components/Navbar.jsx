import React from 'react'

export default function Navbar({mode, onToggle, cartCount, onCartToggle}){
  return (
    <header className="navbar" role="banner" aria-label="Barra de navegação">
      <div className="brand" aria-label="Loja de Penhores">
        <span aria-hidden="true">🛍️</span>
        <span>Loja de Penhores</span>
      </div>
      <div style={{display:'flex', gap:8}}>
        <button className="theme-toggle" onClick={onToggle} aria-pressed={mode==='dark'} aria-label="Alternar tema">
          {mode==='dark' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className="cart badge" onClick={onCartToggle} aria-haspopup="dialog" aria-expanded="true" aria-label={`Carrinho com ${cartCount} itens`}>
          <span className="dot" aria-hidden="true"></span>
          <span>Carrinho ({cartCount})</span>
        </button>
      </div>
    </header>
  )
}
