import React from 'react'
import styled from 'styled-components'

const Backdrop = styled.div`
  position: fixed; inset:0; background: rgba(0,0,0,.4); display:grid; place-items: stretch end; z-index:50;
`
const Panel = styled.aside`
  width: min(420px, 100%); height:100%; background:${({theme})=>theme.colors.bg}; color:${({theme})=>theme.colors.fg};
  border-left:1px solid ${({theme})=>theme.colors.border}; box-shadow:${({theme})=>theme.shadow};
  display:grid; grid-template-rows:auto 1fr auto;
`
const Row = styled.div`
  display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid ${({theme})=>theme.colors.border};
  &:last-child{ border-bottom:none; border-top:1px solid ${({theme})=>theme.colors.border}; }
`
const Body = styled.div` padding:12px; overflow:auto; `
const Item = styled.li`
  display:grid; grid-template-columns:1fr auto auto; gap:8px; align-items:center; padding:8px 0; border-bottom:1px dashed ${({theme})=>theme.colors.border};
  .t{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
`
const Pill = styled.button`
  background:none; border:1px solid ${({theme})=>theme.colors.border}; color:${({theme})=>theme.colors.fg};
  padding:8px 12px; border-radius:999px; cursor:pointer;
`

export default function CartDrawer({open, items, onClose, formatCurrency}){
  React.useEffect(()=>{
    function onKey(e){ if(e.key==='Escape') onClose() }
    if(open) window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if(!open) return null
  const total = items.reduce((acc,i)=> acc + i.price * i.qty, 0)
  return (
    <Backdrop role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <Panel>
        <Row><h2>Carrinho</h2><Pill onClick={onClose} autoFocus aria-label="Fechar carrinho">✕</Pill></Row>
        <Body>
          {items.length===0 ? <p>Seu carrinho está vazio.</p> : (
            <ul>
              {items.map(it=>(
                <Item key={it.id}>
                  <span className="t">{it.title}</span>
                  <span>× {it.qty}</span>
                  <span>{formatCurrency(it.price * it.qty)}</span>
                </Item>
              ))}
            </ul>
          )}
        </Body>
        <Row><strong>Total: {formatCurrency(total)}</strong><Pill disabled={items.length===0}>Finalizar</Pill></Row>
      </Panel>
    </Backdrop>
  )
}
