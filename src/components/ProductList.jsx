/**
 * ProductList.jsx
 * Grid responsive de productos filtrados.
 * Muestra mensaje de sin resultados cuando corresponde.
 */
import { useState } from 'react';
import React from 'react'
import ProductCard from './ProductCard'
import './ProductList.css'

export default function ProductList({ productos, onOpenFilters, filtrosActivos }) {
  
  return (
    <section className="product-list-section" aria-label="Catálogo de fragancias">
      {/* Toolbar */}
      <div className="product-list__toolbar">

        {/* Botón de filtros solo en mobile */}
        <button
          className={`product-list__filter-btn ${filtrosActivos > 0 ? 'product-list__filter-btn--active' : ''}`}
          onClick={onOpenFilters}
          aria-label="Abrir filtros"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
          Filtros
          {filtrosActivos > 0 && (
            <span className="product-list__filter-count">{filtrosActivos}</span>
          )}
        </button>
      </div>

      {/* Grid o mensaje vacío */}
      {productos.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="product-grid">
          {productos.map((producto, i) => (
            <div
              key={producto.id}
              style={{ animationDelay: `${Math.min(i * 50, 400)}ms` }}
            >
              <ProductCard producto={producto} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">◈</div>
      <h3 className="empty-state__title">Sin resultados</h3>
      <p className="empty-state__text">
        No encontramos zapatillas con los filtros actuales.<br />
        Intentá con otros criterios de búsqueda.
      </p>
    </div>
  )
}
