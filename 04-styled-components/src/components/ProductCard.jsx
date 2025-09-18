import React from 'react'
import styled, { css } from 'styled-components'

const Card = styled.article`
  border:1px solid ${({theme})=>theme.colors.border};
  border-radius:${({theme})=>theme.radius};
  background:${({theme})=>theme.colors.card};
  box-shadow:${({theme})=>theme.shadow};
  transition: transform .2s, box-shadow .2s;
  overflow: clip;
  &:hover{ transform: translateY(-2px); box-shadow: ${({theme})=>theme.shadowHover}; }
`
const Media = styled.img`
  aspect-ratio: 1/1; width:100%; object-fit:cover;
  background: linear-gradient(180deg, #e5e7eb, #cbd5e1);
`
const Body = styled.div` padding:12px; display:grid; gap:8px; `
const Title = styled.h3`
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-height:3.2em;
`
const Price = styled.div` font-weight:700; `
const Rating = styled.div` color:#eab308; `
const Tag = styled.span`
  font-size:12px; border-radius:999px; padding:2px 8px; border:1px solid ${({theme})=>theme.colors.border}; width:fit-content;
`

const btnBase = css`
  display:inline-flex; align-items:center; justify-content:center; gap:8px; cursor:pointer;
  height:36px; padding:0 14px; border-radius:10px; border:1px solid transparent;
  transition: transform .15s, opacity .15s, background .15s, color .15s;
  &:disabled{ opacity:.6; cursor:not-allowed; }
`
const BtnSolid = styled.button`
  ${btnBase}
  background:${({theme})=>theme.colors.primary}; color:${({theme})=>theme.colors.primaryContrast};
  &:hover{ filter:brightness(1.05); }
`
const BtnOutline = styled.button`
  ${btnBase}
  background:transparent; color:${({theme})=>theme.colors.fg}; border-color:${({theme})=>theme.colors.border};
  &:hover{ background: color-mix(in oklab, ${({theme})=>theme.colors.primary}, transparent 88%); }
`
const BtnGhost = styled.button`
  ${btnBase}
  background:transparent; color:${({theme})=>theme.colors.fg};
  &:hover{ background: color-mix(in oklab, ${({theme})=>theme.colors.fg}, transparent 92%); }
`

export default function ProductCard({ product, formatCurrency, onAdd }){
  const [adding, setAdding] = React.useState(false)
  const { title, price, rating, tag, image } = product
  function add(){
    onAdd && onAdd(product)

    setAdding(true)
    setTimeout(()=> setAdding(false), 600)
  }
  return (
    <Card role="listitem" aria-label={title}>
      <Media src={image} loading="lazy" alt="" />
      <Body>
        <Tag aria-label={`Tag ${tag}`}>{tag}</Tag>
        <Title title={title}>{title}</Title>
        <Price>{formatCurrency(price)}</Price>
        <Rating aria-label={`Avaliação ${rating} de 5`}>
          {'★'.repeat(Math.round(rating))}<span aria-hidden="true"> ({rating})</span>
        </Rating>
        <div style={{display:'flex', gap:8}}>
          <BtnSolid onClick={add} disabled={adding} aria-busy={adding}>
            {adding ? 'Adicionando…' : 'Adicionar'}
          </BtnSolid>
          <BtnOutline>Detalhes</BtnOutline>
          <BtnGhost aria-label="Salvar nos favoritos">★</BtnGhost>
        </div>
      </Body>
    </Card>
  )
}
