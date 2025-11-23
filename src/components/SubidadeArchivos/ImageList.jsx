import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

export default function ImageList() {
  const [imagenes, setImagenes] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarImagenes = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "imagenes"));
      const lista = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setImagenes(lista);
    } catch (error) {
      console.error("Error cargando imágenes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarImagenes();
  }, []);

  if (loading) return <p>Cargando imágenes...</p>;

  return (
    <div className="mt-4">
      <h3>Imágenes subidas</h3>
      <div className="row">
        {imagenes.map(img => (
          <div key={img.id} className="col-md-4 mb-4 text-center">
            {/* Si hay imagen, mostrarla */}
            {img.url ? (
              <img
                src={img.url}
                alt={img.nombre || "imagen subida"}
                style={{ width: "50%", borderRadius: "10px", margin: "20px" }}
              />
            ) : (
              <div style={{ width: "50%", margin: "20px", height: 120, display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5", borderRadius: 8 }}>
                <span className="text-muted">Sin imagen</span>
              </div>
            )}
            <p className="mt-2">{img.nombre}</p>
          </div>
        ))}
      </div>
    </div>
  );
}