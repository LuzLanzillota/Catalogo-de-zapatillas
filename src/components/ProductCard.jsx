import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ producto }) {
  const { agregarAlCarrito, items } = useCart();
  const [added, setAdded] = useState(false);

  // ✔️ Detectar si tiene descuento
  const descuento = Number(producto.descuento) || 0;
const tieneDescuento = descuento > 0;

  // ✔️ Calcular precio final correctamente
  const precioFinal = tieneDescuento
    ? producto.precio - (producto.precio * producto.descuento) / 100
    : producto.precio;

  const enCarrito = items.find(i => i.id === producto.id);

  const handleAgregar = (e) => {
    e.preventDefault();
    e.stopPropagation();

    agregarAlCarrito(producto);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const formatPrecio = n =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <article className="product-card">
      <Link to={`/producto/${producto.id}`} className="product-card__link">

        {/* ✔️ Badge SOLO si hay descuento */}
        {tieneDescuento && (
          <div className="product-card__badge">
            {producto.descuento}% off
          </div>
        )}

        {/* Imagen */}
        <div className="product-card__image-wrap">
          <img
            src={producto.imagen}
            alt={`${producto.nombre} - ${producto.marca}`}
            className="product-card__image"
            loading="lazy"
            onError={e => {
              e.target.src =
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop';
            }}
          />
        </div>

        {/* Info */}
        <div className="product-card__body">
          <div className="product-card__meta">
            <span className="product-card__marca">
              {producto.marca}
            </span>
          </div>

          <h3 className="product-card__nombre">
            {producto.nombre}
          </h3>

          <div className="product-card__talles">
            {producto.talles.map(t => (
              <span key={t} className="talle-chip">
                {t}
              </span>
            ))}
          </div>

          {/* ✔️ Precios correctos */}
          <div className="product-card__precio-wrap">
            {tieneDescuento ? (
              <>
                <span className="product-card__precio-original">
                  {formatPrecio(producto.precio)}
                </span>
                <span className="product-card__precio-final">
                  {formatPrecio(precioFinal)}
                </span>
              </>
            ) : (
              <span className="product-card__precio-final">
                {formatPrecio(producto.precio)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}