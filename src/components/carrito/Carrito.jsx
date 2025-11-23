import React from "react";
import CarritoItem from "./CarritoItem";

export default function Carrito({ items, onEliminar, onClear }) {
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  const handleClear = () => {
    if (items.length === 0) return;
    const confirma = window.confirm("¿Seguro que quieres vaciar el carrito?");
    if (confirma && typeof onClear === "function") {
      onClear();
    }
  };

  if (items.length === 0) return (
    <div className="mt-4">
      <h4>Carrito</h4>
      <p>Carrito vacío</p>
    </div>
  );

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h4 className="m-0">Carrito</h4>
        <button className="btn btn-sm btn-outline-danger" onClick={handleClear}>
          Vaciar carrito
        </button>
      </div>

      <ul className="list-group">
        {items.map(it => (
          <CarritoItem key={it.id} item={it} onEliminar={onEliminar} />
        ))}

        <li className="list-group-item d-flex justify-content-between">
          <b>Total</b>
          <b>${total}</b>
        </li>
      </ul>
    </div>
  );
}
