import React from 'react'

export default function ProductCard({ product, formatCurrency, onAdd }){
  const [adding, setAdding] = React.useState(false)
  function add(){
    onAdd && onAdd(product)

    setAdding(true)
    setTimeout(()=> setAdding(false), 600)
  }
  const { title, price, rating, tag, image } = product
  return (
    <article className="card" role="listitem" aria-label={title}>
      <img className="card-media" src={image} loading="lazy" alt="" />
      <div className="card-body">
        <span className="tag" aria-label={`Tag ${tag}`}>{tag}</span>
        <h3 className="title" title={title}>{title}</h3>
        <div className="price">{formatCurrency(price)}</div>
        <div className="rating" aria-label={`Avaliação ${rating} de 5`}>
          {'★'.repeat(Math.round(rating))}<span aria-hidden="true"> ({rating})</span>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn solid" onClick={add} disabled={adding} aria-busy={adding}>
            {adding ? 'Adicionando…' : 'Adicionar'}
          </button>
          <button className="btn outline">Detalhes</button>
          <button className="btn ghost" aria-label="Salvar nos favoritos">★</button>
        </div>
      </div>
    </article>
  )
}
