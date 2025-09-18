import React from 'react'
import s from './navbar.module.css'
export default function Navbar({mode, onToggle, cartCount, onCartToggle}){
  return (
    <header className={s.navbar} role="banner" aria-label="Barra de navegação">
      <div className={s.brand} aria-label="Loja de Penhores">
        <span aria-hidden="true">🛍️</span>
        <span>Loja de Penhores</span>
      </div>
      <div className={s.actions}>
        <button className={s.pill} onClick={onToggle} aria-pressed={mode==='dark'} aria-label="Alternar tema">
          {mode==='dark' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className={`${s.pill} ${s.badge}`} onClick={onCartToggle} aria-haspopup="dialog" aria-expanded="true" aria-label={`Carrinho com ${cartCount} itens`}>
          <span className={s.dot} aria-hidden="true"></span>
          <span>Carrinho ({cartCount})</span>
        </button>
      </div>
    </header>
  )
}
