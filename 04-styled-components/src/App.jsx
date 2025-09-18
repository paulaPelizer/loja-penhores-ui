import React from 'react'
import styled from 'styled-components'
import Navbar from './components/Navbar.jsx'
import Card from './components/ProductCard.jsx'
import Skeleton from './components/Skeleton.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { products } from './data.js'
import { formatCurrency } from './utils.js'

const Container = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
`
const Grid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  @media (min-width: 481px){ grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (min-width: 769px){ grid-template-columns: repeat(3, minmax(0, 1fr)); }
  @media (min-width: 1025px){ grid-template-columns: repeat(4, minmax(0, 1fr)); }
`

export default function App({mode, onToggle}){
  const [loading, setLoading] = React.useState(true)
  const [cartOpen, setCartOpen] = React.useState(false)
  const [cart, setCart] = React.useState([])
  React.useEffect(()=>{
    const t = setTimeout(()=> setLoading(false), 1200)
    return ()=> clearTimeout(t)
  }, [])
  return (
    <div>
      <Navbar mode={mode} onToggle={onToggle} cartCount={cart.reduce((a,i)=>a+i.qty,0)} onCartToggle={()=>setCartOpen(true)} />
      <Container aria-live="polite">
        <Grid role="list" aria-label="Lista de produtos">
          {loading
            ? Array.from({length:6}).map((_,i)=>(<Skeleton key={i}/>))
            : products.map(p => <Card key={p.id} product={p} formatCurrency={formatCurrency} onAdd={(prod)=>{
            setCart((prev)=>{
              const idx = prev.findIndex(i=>i.id===prod.id)
              if(idx>-1){ const cp=[...prev]; cp[idx]={...cp[idx], qty: cp[idx].qty+1}; return cp }
              return [...prev, {...prod, qty:1}]
            })
          }} />)
          }
        </Grid>
      </Container>
      <CartDrawer open={cartOpen} items={cart} onClose={()=>setCartOpen(false)} formatCurrency={formatCurrency} />
    </div>
  )
}
