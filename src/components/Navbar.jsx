/**
 * Navbar.jsx
 * Barra de navegación fija con:
 * - Logo / título
 * - Buscador en tiempo real
 * - Botón del carrito con badge de cantidad
 */

import React, { useRef } from 'react'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar({ busqueda, onBusquedaChange, onCartToggle }) {
  const { totalUnidades } = useCart()
  const inputRef = useRef(null)

  const handleClearSearch = () => {
    onBusquedaChange('')
    inputRef.current?.focus()
  }

  return (
    <nav className="navbar" role="navigation" aria-label="Navegación principal">
      {/* Logo */}
      <div className="navbar__brand">
        <img src="\images\Logo\hush_puppies_logo.png" alt="Logo de hush puppies" />
        {/* <span className="navbar__brand-name">KICKS</span> */}
      </div>

      {/* Buscador */}
      <div className="navbar__search">
        <svg className="navbar__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className="navbar__search-input"
          placeholder="Buscar"
          value={busqueda}
          onChange={e => onBusquedaChange(e.target.value)}
          aria-label="Buscar perfumes"
        />
        {busqueda && (
          <button
            className="navbar__search-clear"
            onClick={handleClearSearch}
            aria-label="Limpiar búsqueda"
          >
            ✕
          </button>
        )}
      </div>
    </nav>
  )
}
