import React from 'react'
import { useCart } from '../context/CartContext'

export default function Navbar({ onNavigate }){
  const { total, cart } = useCart()

  return (
    <header className="navbar">
      <div className="brand" style={{cursor:'pointer'}} onClick={()=>onNavigate('home')}>
        <div className="logo">MM</div>
        <div>
          <div>Pizzería Mamma Mía</div>
          <small style={{opacity:0.9}}>Del horno a tu mesa</small>
        </div>
      </div>

      <div className="nav-actions">
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:'0.95rem'}}>Total: <strong>${total.toFixed(2)}</strong></div>
          <div style={{fontSize:'0.8rem', opacity:0.95}}>{cart.length} producto(s)</div>
        </div>

        <button onClick={()=>onNavigate('home')}>Home</button>
        <button onClick={()=>onNavigate('cart')}>Carrito</button>
      </div>
    </header>
  )
}
