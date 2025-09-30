import React from 'react'
import { useCart } from '../context/CartContext'

export default function Cart(){
  const { cart, updateQty, removeFromCart, total } = useCart()

  if(cart.length === 0){
    return (
      <section>
        <h2>Carrito</h2>
        <p>Tu carrito está vacío. Ve a <strong>Home</strong> para agregar pizzas.</p>
      </section>
    )
  }

  return (
    <section>
      <h2>Carrito</h2>
      <div className="cart-list">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div style={{flex:1}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                  <div style={{fontWeight:700}}>{item.name}</div>
                  <div style={{color:'#666'}}>Precio unitario: ${Number(item.price).toFixed(2)}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontWeight:700}}>${(item.price * item.qty).toFixed(2)}</div>
                </div>
              </div>

              <div style={{marginTop:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div className="qty-controls">
                  <button className="btn secondary" onClick={()=> updateQty(item.id, item.qty - 1)}>-</button>
                  <div style={{minWidth:28, textAlign:'center'}}>{item.qty}</div>
                  <button className="btn" onClick={()=> updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <div>
                  <button className="btn secondary" onClick={()=> removeFromCart(item.id)}>Eliminar</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="total-row">
        <div>Total de la compra</div>
        <div>${total.toFixed(2)}</div>
      </div>
    </section>
  )
}
