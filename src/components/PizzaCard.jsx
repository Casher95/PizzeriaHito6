import React from 'react'

export default function PizzaCard({ pizza, onAdd }){
  return (
    <article className="card">
      <img src={pizza.img} alt={pizza.name} />
      <h3>{pizza.name}</h3>
      <p>{pizza.desc}</p>
      <div className="actions">
        <div>
          <strong>${pizza.price.toFixed(2)}</strong>
        </div>
        <div>
          <button className="btn" onClick={()=>onAdd(pizza)}>Añadir</button>
        </div>
      </div>
    </article>
  )
}
