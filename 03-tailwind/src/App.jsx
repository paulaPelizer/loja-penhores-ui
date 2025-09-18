import React from 'react'
import { products } from './data.js'
import { formatCurrency, usePersistentTheme } from './utils.js'
import Navbar from './components/Navbar.jsx'
import Card from './components/ProductCard.jsx'
import Skeleton from './components/Skeleton.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import './index.css'

export default function App(){
  const { mode, toggle } = usePersistentTheme('light')
  const [loading, setLoading] = React.useState(true)
  const [cartOpen, setCartOpen] = React.useState(false)
  const [cart, setCart] = React.useState([])

  React.useEffect(()=>{
    document.documentElement.classList.toggle('dark', mode==='dark')
  }, [mode])

  React.useEffect(()=>{
    const t = setTimeout(()=> setLoading(false), 1200)
    return ()=> clearTimeout(t)
  }, [])

  return (
    <div>
      <Navbar mode={mode} onToggle={toggle} cartCount={cart.reduce((a,i)=>a+i.qty,0)} onCartToggle={()=>setCartOpen(true)} />
      <main className="max-w-[1200px] mx-auto p-4" aria-live="polite">
        <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 sm2:grid-cols-3 md2:grid-cols-4" role="list" aria-label="Lista de produtos">
          {loading
            ? Array.from({length:6}).map((_,i)=>(<Skeleton key={i} />))
            : products.map(p => <Card key={p.id} product={p} formatCurrency={formatCurrency} onAdd={(prod)=>{
              setCart((prev)=>{
                const idx = prev.findIndex(i=>i.id===prod.id)
                if(idx>-1){ const cp=[...prev]; cp[idx]={...cp[idx], qty: cp[idx].qty+1}; return cp }
                return [...prev, {...prod, qty:1}]
              })
            }} />)
          }
        </div>
      </main>
      <CartDrawer open={cartOpen} items={cart} onClose={()=>setCartOpen(false)} formatCurrency={formatCurrency} />
    </div>
  )
}
