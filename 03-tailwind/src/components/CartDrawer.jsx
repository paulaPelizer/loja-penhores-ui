import React from 'react'

export default function CartDrawer({open, items, onClose, formatCurrency}){
  React.useEffect(()=>{
    function onKey(e){ if(e.key==='Escape') onClose() }
    if(open) window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if(!open) return null
  const total = items.reduce((acc,i)=> acc + i.price * i.qty, 0)
  return (
    <div className="fixed inset-0 bg-black/40 grid place-items-stretch z-50" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <aside className="w-[min(420px,100%)] h-full bg-[var(--bg)] text-[var(--fg)] border-l border-[var(--border)] shadow-card grid grid-rows-[auto_1fr_auto] ml-auto">
        <div className="flex items-center justify-between p-3 border-b border-[var(--border)]">
          <h2 className="text-lg font-semibold">Carrinho</h2>
          <button className="border border-[var(--border)] rounded-full px-3 py-2" onClick={onClose} autoFocus aria-label="Fechar carrinho">✕</button>
        </div>
        <div className="p-3 overflow-auto">
          {items.length===0 ? <p>Seu carrinho está vazio.</p> : (
            <ul className="space-y-2">
              {items.map(it=>(
                <li key={it.id} className="grid grid-cols-[1fr_auto_auto] gap-2 items-center py-2 border-b border-dashed border-[var(--border)]">
                  <span className="truncate">{it.title}</span>
                  <span>× {it.qty}</span>
                  <span>{formatCurrency(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex items-center justify-between p-3 border-t border-[var(--border)]">
          <strong>Total: {formatCurrency(total)}</strong>
          <button className="inline-flex items-center justify-center h-9 px-3 rounded-[10px] bg-[var(--primary)] text-[var(--primary-contrast)]">Finalizar</button>
        </div>
      </aside>
    </div>
  )
}
