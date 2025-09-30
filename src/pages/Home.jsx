import React from 'react'
import { pizzas } from '../data/pizzas'
import PizzaCard from '../components/PizzaCard'
import { useCart } from '../context/CartContext'

export default function Home(){
  const { addToCart } = useCart()

  // Simula fetch (en caso de que quieras leer desde API)
  const [items] = React.useState(pizzas)

  return (
    <section>
      <h2>Menú</h2>
      <p>Elige tus pizzas favoritas y agrégalas al carrito.</p>

      <div className="grid" style={{marginTop:16}}>
        {items.map(p => (
          <PizzaCard key={p.id} pizza={p} onAdd={(prod) => addToCart(prod, 1)} />
        ))}
      </div>
    </section>
  )
}
