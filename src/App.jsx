import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Cart from './pages/Cart'

export default function App() {
  // Simple router-like state (no react-router required)
  const [route, setRoute] = React.useState('home')

  return (
    <div className="app">
      <Navbar onNavigate={setRoute} />
      <main className="container">
        {route === 'home' && <Home />}
        {route === 'cart' && <Cart />}
      </main>
    </div>
  )
}
