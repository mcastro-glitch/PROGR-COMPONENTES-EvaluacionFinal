import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

export default function SolicitudList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarSolicitudes = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "solicitudes"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const lista = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(lista);
    } catch (err) {
      console.error("Error cargando solicitudes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  if (loading) return <p>Cargando solicitudes...</p>;
  if (!items.length) return <p>No hay solicitudes aún.</p>;

  return (
    <div className="mt-4">
      <h3>Solicitudes recibidas</h3>

      <div className="row">
        {items.map(it => (
          <div key={it.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm">
              {it.imageUrl ? (
                <div style={{ overflow: "hidden", height: 220 }}>
                  <img
                    src={it.imageUrl}
                    alt={it.producto || "imagen solicitud"}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              ) : (
                <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
                  <span className="text-muted">Sin imagen</span>
                </div>
              )}

              <div className="card-body d-flex flex-column">
                <h5 className="card-title mb-1">{it.producto || "Sin nombre"}</h5>
                <p className="card-text small text-muted mb-2" style={{ wordBreak: "break-word" }}>
                  {it.email}
                </p>
                <p className="card-text" style={{ flexGrow: 1 }}>{it.descripcion}</p>

                <div className="mt-2 d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {it.createdAt && it.createdAt.seconds
                      ? new Date(it.createdAt.seconds * 1000).toLocaleString()
                      : ""}
                  </small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
