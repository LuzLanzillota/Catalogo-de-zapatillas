/**
 * Filters.jsx — Panel de filtros para zapatillas
 * Filtros: género, talle, precio, color, solo oferta, ordenar
 */

import React from 'react'
import { getTalles, getColores } from '../data/productos'
import './Filters.css'

const GENEROS = ['masculino', 'femenino', 'unisex']

// Mapa de colores para los chips visuales
const COLOR_MAP = {
  blanco: '#f5f5f0',
  negro:  '#1a1a1a',
  azul:   '#3a6ea8',
  gris:   '#888888',
  beige:  '#f5f5dc',
  marron: '#8b4513',
}

export default function Filters({ filters, setFilter, toggleArrayFilter, resetFilters, filtrosActivos, isOpen, onClose }) {
  const talles  = getTalles()
  const colores = getColores()

  const formatPrecio = v =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v)

  return (
    <>
      {isOpen && <div className="filters-overlay" onClick={onClose} aria-hidden="true" />}

      <aside className={`filters ${isOpen ? 'filters--open' : ''}`} aria-label="Filtros">
        {/* Header */}
        <div className="filters__header">
          <h2 className="filters__title">
            Filtros
            {filtrosActivos > 0 && <span className="filters__count">{filtrosActivos}</span>}
          </h2>
          <div className="filters__header-actions">
            {filtrosActivos > 0 && (
              <button className="filters__reset" onClick={resetFilters}>Limpiar</button>
            )}
            <button className="filters__close-btn" onClick={onClose} aria-label="Cerrar">✕</button>
          </div>
        </div>

        {/* Ordenar */}
        <FilterSection title="Ordenar por">
          <select
            className="filters__select"
            value={filters.ordenar}
            onChange={e => setFilter('ordenar', e.target.value)}
          >
            <option value="destacados">Destacados</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="nombre-asc">Nombre A–Z</option>
          </select>
        </FilterSection>

        {/* Solo con descuento */}
        <FilterSection title="Ofertas">
          <label className="filters__toggle">
            <input
              type="checkbox"
              checked={filters.soloConDescuento}
              onChange={e => setFilter('soloConDescuento', e.target.checked)}
            />
            <span className="filters__toggle-label">
              <span className="badge-sale">OFERTA</span>
              Solo con descuento
            </span>
          </label>
        </FilterSection>

        {/* Rango de precio */}
        <FilterSection title="Precio máximo">
          <div className="filters__range-labels">
            <span>{formatPrecio(0)}</span>
            <span>{formatPrecio(filters.precioMax)}</span>
          </div>
          <input
            type="range"
            className="filters__range"
            min={0}
            max={160000}
            step={5000}
            value={filters.precioMax}
            onChange={e => setFilter('precioMax', Number(e.target.value))}
          />
        </FilterSection>

        {/* Género */}
        <FilterSection title="Género">
          <div className="filters__chips">
            {GENEROS.map(g => (
              <button
                key={g}
                className={`filters__chip ${filters.generos.includes(g) ? 'filters__chip--active' : ''}`}
                onClick={() => toggleArrayFilter('generos', g)}
              >
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Color */}
        <FilterSection title="Color">
          <div className="filters__colors">
            {colores.map(color => (
              <button
                key={color}
                className={`filters__color-btn ${filters.colores.includes(color) ? 'filters__color-btn--active' : ''}`}
                onClick={() => toggleArrayFilter('colores', color)}
                title={color.charAt(0).toUpperCase() + color.slice(1)}
                aria-label={color}
              >
                <span
                  className="filters__color-swatch"
                  style={{ background: COLOR_MAP[color] || '#888' }}
                />
                <span className="filters__color-label">
                  {color.charAt(0).toUpperCase() + color.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Talle */}
        <FilterSection title="Talle (EU)">
          <div className="filters__chips filters__chips--talles">
            {talles.map(t => (
              <button
                key={t}
                className={`filters__chip filters__chip--talle ${filters.talles.includes(t) ? 'filters__chip--active' : ''}`}
                onClick={() => toggleArrayFilter('talles', t)}
              >
                {t}
              </button>
            ))}
          </div>
        </FilterSection>

      </aside>
    </>
  )
}

function FilterSection({ title, children }) {
  return (
    <div className="filter-section">
      <h3 className="filter-section__title">{title}</h3>
      {children}
    </div>
  )
}