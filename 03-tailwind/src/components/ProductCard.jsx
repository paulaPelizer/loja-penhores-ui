import React from 'react'
import Button from './Button.jsx'

export default function ProductCard({ product, formatCurrency, onAdd }){
  const [adding, setAdding] = React.useState(false)
  const { title, price, rating, tag, image } = product
  function add(){
    onAdd && onAdd(product)

    setAdding(true)
    setTimeout(()=> setAdding(false), 600)
  }
  return (
    <article className="border border-[var(--border)] rounded-xl2 bg-[var(--card)] shadow-card transition hover:-translate-y-0.5 hover:shadow-cardHover overflow-clip" role="listitem" aria-label={title}>
      <img className="aspect-square w-full object-cover bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900" src={image} loading="lazy" alt="" />
      <div className="p-3 grid gap-2">
        <span className="text-xs border border-[var(--border)] rounded-full px-2 w-fit">{tag}</span>
        <h3 className="line-clamp-2 min-h-[3.2em]" title={title}>{title}</h3>
        <div className="font-bold">{formatCurrency(price)}</div>
        <div className="text-yellow-500" aria-label={`Avaliação ${rating} de 5`}>
          {'★'.repeat(Math.round(rating))}<span aria-hidden="true"> ({rating})</span>
        </div>
        <div className="flex gap-2">
          <Button variant="solid" onClick={add} disabled={adding} ariaBusy={adding}>{adding ? 'Adicionando…' : 'Adicionar'}</Button>
          <Button variant="outline">Detalhes</Button>
          <Button variant="ghost" ariaLabel="Salvar nos favoritos">★</Button>
        </div>
      </div>
    </article>
  )
}
