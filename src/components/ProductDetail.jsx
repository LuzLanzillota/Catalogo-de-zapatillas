import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productos } from '../data/productos';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarAlCarrito } = useCart();

  // Buscamos el producto asegurando que el ID sea número
  const producto = productos.find(p => p.id === Number(id));

  // Si no existe, evitamos que rompa el resto del código
  if (!producto) {
    return <div className="error-container">Producto no encontrado</div>;
  }

  // Calculamos el precio con descuento aquí mismo por seguridad
  const tieneDescuento = producto.descuento > 0;
  const precioFinal = tieneDescuento 
    ? producto.precio * (1 - producto.descuento / 100) 
    : producto.precio;

  return (
    <main className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Volver</button>

      <div className="detail-container">
        <div className="detail-image-section">
          <img src={producto.imagen} alt={producto.nombre} />
        </div>

        <div className="detail-info-section">
          <span className="detail-marca">{producto.marca}</span>
          <h1 className="detail-nombre">{producto.nombre}</h1>
          <p className="detail-description">{producto.descripcion}</p>

          <div className="detail-price-section">
            {tieneDescuento ? (
              <div className="detail-price-wrapper">
                <span className="detail-price-original">
                  ${producto.precio.toLocaleString('es-AR')}
                </span>
                <span className="detail-price-final">
                  ${Math.round(precioFinal).toLocaleString('es-AR')}
                </span>
                <span className="detail-badge">-{producto.descuento}%</span>
              </div>
            ) : (
              <span className="detail-price-final">
                ${producto.precio.toLocaleString('es-AR')}
              </span>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}