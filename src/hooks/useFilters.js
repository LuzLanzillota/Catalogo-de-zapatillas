import { useState, useMemo } from 'react'
import { productos, calcularPrecioFinal } from '../data/productos'

const FILTERS_INITIAL = {
  busqueda: '',
  marcas: [],
  talles: [],
  generos: [],
  colores: [],
  soloConDescuento: false,
  precioMin: 0,
  precioMax: 160000,
  ordenar: 'destacados',
}

// 🔒 función segura
const normalizar = (str) => (str || '').toString().toLowerCase()

export function useFilters() {
  const [filters, setFilters] = useState(FILTERS_INITIAL)

  const setFilter = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }))

  const toggleArrayFilter = (key, value) =>
    setFilters(prev => {
      const arr = prev[key] || []
      return {
        ...prev,
        [key]: arr.includes(value)
          ? arr.filter(v => v !== value)
          : [...arr, value],
      }
    })

  const resetFilters = () => setFilters(FILTERS_INITIAL)

  const productosFiltrados = useMemo(() => {
    let result = [...productos]; // ✅ copia limpia sin modificar datos

    // 🔍 BÚSQUEDA SEGURA
    if (filters.busqueda.trim()) {
      const q = normalizar(filters.busqueda.trim())

      result = result.filter(p =>
        normalizar(p.nombre).includes(q) ||
        normalizar(p.marca).includes(q) ||
        normalizar(p.color).includes(q) // 🔥 extra útil
      )
    }

    // Marca
    if (filters.marcas.length > 0)
      result = result.filter(p => filters.marcas.includes(p.marca))

    // Talle
    if (filters.talles.length > 0)
      result = result.filter(p =>
        (p.talles || []).some(t => filters.talles.includes(t))
      )

    // Género
    if (filters.generos.length > 0)
      result = result.filter(p => filters.generos.includes(p.genero))

    // Color
    if (filters.colores.length > 0)
      result = result.filter(p => filters.colores.includes(p.color))

    // Descuento
    if (filters.soloConDescuento)
      result = result.filter(p => (p.descuento || 0) > 0)

    // Precio
    result = result.filter(p => {
  const precioFinal =
    p.descuento > 0
      ? p.precio - (p.precio * p.descuento) / 100
      : p.precio;

  return (
    precioFinal >= filters.precioMin &&
    precioFinal <= filters.precioMax
  );
});

    // Ordenamiento
    switch (filters.ordenar) {
      case 'precio-asc':
        result.sort((a, b) => a.precioFinal - b.precioFinal)
        break
      case 'precio-desc':
        result.sort((a, b) => b.precioFinal - a.precioFinal)
        break
      case 'nombre-asc':
        result.sort((a, b) =>
          normalizar(a.nombre).localeCompare(normalizar(b.nombre))
        )
        break
      default:
  break; // ❌ no ordenar nada
    }

    return result
  }, [filters])

  const filtrosActivos = useMemo(() => {
    let count = 0
    if (filters.marcas.length) count++
    if (filters.talles.length) count++
    if (filters.generos.length) count++
    if (filters.colores.length) count++
    if (filters.soloConDescuento) count++
    if (filters.precioMin > 0 || filters.precioMax < 160000) count++
    return count
  }, [filters])

  return {
    filters,
    setFilter,
    toggleArrayFilter,
    resetFilters,
    productosFiltrados,
    filtrosActivos,
  }
}