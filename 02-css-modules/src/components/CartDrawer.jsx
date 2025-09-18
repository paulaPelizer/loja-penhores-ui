import React from 'react'
import './drawer.module.css'

export default function CartDrawer({open, items, onClose, formatCurrency}){
  React.useEffect(()=>{
    function onKey(e){ if(e.key==='Escape') onClose() }
    if(open) window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if(!open) return null
  const total = items.reduce((acc,i)=> acc + i.price * i.qty, 0)
  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <aside className="drawer">
        <div className="drawer-header">
          <h2>Carrinho</h2>
          <button className="theme-toggle" onClick={onClose} autoFocus aria-label="Fechar carrinho">✕</button>
        </div>
        <div className="drawer-body">
          {items.length===0 ? <p>Seu carrinho está vazio.</p> : (
            <ul>
              {items.map(it=>(
                <li key={it.id} className="drawer-item">
                  <span className="title">{it.title}</span>
                  <span className="qty">× {it.qty}</span>
                  <span className="price">{formatCurrency(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="drawer-footer">
          <strong>Total: {formatCurrency(total)}</strong>
          <button className="btn solid" disabled={items.length===0} aria-disabled={items.length===0}>Finalizar</button>
        </div>
      </aside>
    </div>
  )
}