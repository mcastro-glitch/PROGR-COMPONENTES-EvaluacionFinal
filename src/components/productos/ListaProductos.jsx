import React, { useState } from "react";
import Producto from "./Producto";
import productosData from "../../data/productos";
import Carrito from "../carrito/Carrito";

export default function ListaProductos(){
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito(prev => {
      const existe = prev.find(p => p.id === producto.id);
      if (existe) return prev.map(p => p.id === producto.id ? {...p, cantidad: p.cantidad + 1} : p);
      return [...prev, {...producto, cantidad: 1}];
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(p => p.id !== id));
  };

  const clearCart = () => {
    setCarrito([]);
  };

  return (
    <div>
      <h2>Productos</h2>
      <div className="d-flex flex-wrap">
        {productosData.map(prod => (
          <Producto key={prod.id} producto={prod} onAgregar={agregarAlCarrito} />
        ))}
      </div>

      <Carrito items={carrito} onEliminar={eliminarDelCarrito} onClear={clearCart} />
    </div>
  );
}
