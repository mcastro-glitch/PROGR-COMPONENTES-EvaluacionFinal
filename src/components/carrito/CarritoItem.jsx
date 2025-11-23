export default function CarritoItem({ item, onEliminar }){
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div><b>{item.nombre}</b> x {item.cantidad}</div>
      <div>
        <span className="me-3">${item.precio * item.cantidad}</span>
        <button className="btn btn-sm btn-danger" onClick={() => onEliminar(item.id)}>Eliminar</button>
      </div>
    </li>
  );
}
