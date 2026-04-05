/**
 * CartContext.jsx
 * Contexto global del carrito. Maneja:
 * - Agregar / quitar / incrementar / decrementar productos
 * - Persistencia en localStorage
 * - Cálculo de totales con descuentos
 */

import React, { createContext, useContext, useState, useEffect } from 'react'
import { calcularPrecioFinal } from '../data/productos'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  // Inicializar desde localStorage si existe
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('parfum_cart')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  // Persistir en localStorage en cada cambio
  useEffect(() => {
    localStorage.setItem('sneakers_cart', JSON.stringify(items))
  }, [items])

  /** Agregar producto al carrito o incrementar si ya existe */
  const agregarAlCarrito = (producto) => {
    setItems(prev => {
      const existente = prev.find(i => i.id === producto.id)
      if (existente) {
        return prev.map(i =>
          i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        )
      }
      // Nuevo item: guardamos precio con descuento calculado
      return [...prev, {
        ...producto,
        cantidad: 1,
        precioFinal: calcularPrecioFinal(producto.precio, producto.descuento),
      }]
    })
  }

  /** Decrementar cantidad (mínimo 1) */
  const decrementarCantidad = (id) => {
    setItems(prev =>
      prev.map(i =>
        i.id === id && i.cantidad > 1
          ? { ...i, cantidad: i.cantidad - 1 }
          : i
      )
    )
  }

  /** Incrementar cantidad */
  const incrementarCantidad = (id) => {
    setItems(prev =>
      prev.map(i =>
        i.id === id ? { ...i, cantidad: i.cantidad + 1 } : i
      )
    )
  }

  /** Eliminar producto del carrito */
  const eliminarDelCarrito = (id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  /** Vaciar el carrito completo */
  const vaciarCarrito = () => setItems([])

  /** Total de unidades */
  const totalUnidades = items.reduce((acc, i) => acc + i.cantidad, 0)

  /** Subtotal con descuentos aplicados */
  const totalPrecio = items.reduce(
    (acc, i) => acc + i.precioFinal * i.cantidad,
    0
  )

  return (
    <CartContext.Provider value={{
      items,
      agregarAlCarrito,
      decrementarCantidad,
      incrementarCantidad,
      eliminarDelCarrito,
      vaciarCarrito,
      totalUnidades,
      totalPrecio,
    }}>
      {children}
    </CartContext.Provider>
  )
}

/** Hook para consumir el carrito */
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
