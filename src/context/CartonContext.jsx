import React from 'react'

const CartContext = React.createContext()

export function CartProvider({ children }){
  const [cart, setCart] = React.useState(() => {
    try {
      const raw = localStorage.getItem('cart_v1')
      return raw ? JSON.parse(raw) : []
    } catch { return [] }
  })

  // Guardar en localStorage para persistencia ligera
  React.useEffect(() => {
    try { localStorage.setItem('cart_v1', JSON.stringify(cart)) } catch {}
  }, [cart])

  // agrega un producto (si ya existe incrementa cantidad)
  function addToCart(product, qty = 1){
    setCart(prev => {
      const found = prev.find(p => p.id === product.id)
      if(found){
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      }
      return [...prev, { ...product, qty }]
    })
  }

  // elimina por completo el producto del carrito
  function removeFromCart(productId){
    setCart(prev => prev.filter(p => p.id !== productId))
  }

  // actualizar cantidad (puede ser incremento o decremento)
  function updateQty(productId, newQty){
    setCart(prev => {
      if(newQty <= 0) return prev.filter(p => p.id !== productId)
      return prev.map(p => p.id === productId ? { ...p, qty: newQty } : p)
    })
  }

  // calcular total
  const total = React.useMemo(()=>{
    return cart.reduce((s, it) => s + (Number(it.price) || 0) * (Number(it.qty) || 0), 0)
  }, [cart])

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      total
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const ctx = React.useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
