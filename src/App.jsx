import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React, { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { useFilters }   from './hooks/useFilters'
import Navbar      from './components/Navbar'
import Filters     from './components/Filters'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail' // <-- Importa el nuevo componente

import './App.css'

// Componente para la vista principal del catálogo
function CatalogView({ productosFiltrados, filters, setFilter, toggleArrayFilter, resetFilters, filtrosActivos, setFiltersOpen, filtersOpen }) {
  return (
    <div className="catalog-layout">
      <Filters
        filters={filters}
        setFilter={setFilter}
        toggleArrayFilter={toggleArrayFilter}
        resetFilters={resetFilters}
        filtrosActivos={filtrosActivos}
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
      />
      <ProductList
        productos={productosFiltrados}
        onOpenFilters={() => setFiltersOpen(true)}
        filtrosActivos={filtrosActivos}
      />
    </div>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const {
    filters,
    setFilter,
    toggleArrayFilter,
    resetFilters,
    productosFiltrados,
    filtrosActivos,
  } = useFilters();

  const handleBusqueda = (value) => setFilter('busqueda', value);

  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar
            busqueda={filters.busqueda}
            onBusquedaChange={handleBusqueda}
            onCartToggle={() => setCartOpen(true)}
          />

          <main className="main-content">
            <Routes>
              {/* Ruta principal: Catálogo */}
              <Route path="/" element={
                <CatalogView 
                  productosFiltrados={productosFiltrados}
                  filters={filters}
                  setFilter={setFilter}
                  toggleArrayFilter={toggleArrayFilter}
                  resetFilters={resetFilters}
                  filtrosActivos={filtrosActivos}
                  setFiltersOpen={setFiltersOpen}
                  filtersOpen={filtersOpen}
                />
              } />

              {/* Ruta de detalle: Producto individual */}
              <Route path="/producto/:id" element={<ProductDetail />} />
            </Routes>
          </main>

        </div>
      </BrowserRouter>
    </CartProvider>
  )
}