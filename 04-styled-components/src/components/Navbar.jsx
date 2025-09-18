import React from 'react'
import styled from 'styled-components'

const Bar = styled.header`
  position: sticky; top: 0; z-index: 10;
  display:flex; align-items:center; justify-content:space-between;
  padding:12px 16px; border-bottom:1px solid ${({theme})=>theme.colors.border};
  background: ${({theme})=>theme.colors.bg}cc;
  backdrop-filter: saturate(1.1) blur(6px);
`
const Brand = styled.div`
  display:flex; gap:10px; align-items:center; font-weight:700;
`
const Actions = styled.div` display:flex; gap:8px; `
const Pill = styled.button`
  background:none; border:1px solid ${({theme})=>theme.colors.border}; color:${({theme})=>theme.colors.fg};
  padding:8px 12px; border-radius:999px; cursor:pointer; transition: transform .2s, opacity .2s, box-shadow .2s;
  &:hover{ transform: translateY(-1px); box-shadow: ${({theme})=>theme.shadow}; }
`

const Dot = styled.span`
  width:8px; height:8px; border-radius:50%; background:${({theme})=>theme.colors.primary}; display:inline-block;
`

export default function Navbar({mode, onToggle, cartCount, onCartToggle}){
  return (
    <Bar role="banner" aria-label="Barra de navegação">
      <Brand aria-label="Loja de Penhores">
        <span aria-hidden="true">🛍️</span>
        <span>Loja de Penhores</span>
      </Brand>
      <Actions>
        <Pill onClick={onToggle} aria-pressed={mode==='dark'} aria-label="Alternar tema">
          {mode==='dark' ? 'Modo claro' : 'Modo escuro'}
        </Pill>
        <Pill onClick={onCartToggle} aria-haspopup="dialog" aria-expanded="true" aria-label={`Carrinho com ${cartCount} itens`}>
          <Dot aria-hidden="true" /> <span>Carrinho ({cartCount})</span>
        </Pill>
      </Actions>
    </Bar>
  )
}
