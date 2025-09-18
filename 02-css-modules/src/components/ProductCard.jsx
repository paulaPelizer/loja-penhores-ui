import React from 'react'
import s from './product-card.module.css'
import b from './button.module.css'

export default function ProductCard({ product, formatCurrency, onAdd }){
  const [adding, setAdding] = React.useState(false)
  function add(){
    onAdd && onAdd(product)

    setAdding(true)
    setTimeout(()=> setAdding(false), 600)
  }
  const { title, price, rating, tag, image } = product
  return (
    <article className={s.card} role="listitem" aria-label={title}>
      <img className={s.media} src={image} loading="lazy" alt="" />
      <div className={s.body}>
        <span className={s.tag} aria-label={`Tag ${tag}`}>{tag}</span>
        <h3 className={s.title} title={title}>{title}</h3>
        <div className={s.price}>{formatCurrency(price)}</div>
        <div className={s.rating} aria-label={`Avaliação ${rating} de 5`}>
          {'★'.repeat(Math.round(rating))}<span aria-hidden="true"> ({rating})</span>
        </div>
        <div className={s.row}>
          <button className={`${b.btn} ${b.solid}`} onClick={add} disabled={adding} aria-busy={adding}>
            {adding ? 'Adicionando…' : 'Adicionar'}
          </button>
          <button className={`${b.btn} ${b.outline}`}>Detalhes</button>
          <button className={`${b.btn} ${b.ghost}`} aria-label="Salvar nos favoritos">★</button>
        </div>
      </div>
    </article>
  )
}
