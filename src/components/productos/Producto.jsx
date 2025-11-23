// src/components/productos/Producto.jsx
import React from "react";

export default function Producto({ producto, onAgregar }) {
  return (
    <div className="card m-2" style={{width: "18rem"}}>
      <div className="producto-img-wrapper">
        <img
          src={producto.img}
          alt={producto.nombre}
          className="producto-imagen"
        />
      </div>

      <div className="card-body">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text">${producto.precio}</p>
        <button className="btn btn-primary" onClick={() => onAgregar(producto)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
