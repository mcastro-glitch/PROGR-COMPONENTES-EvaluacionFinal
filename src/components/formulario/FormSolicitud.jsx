import React, { useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

export default function FormSolicitud() {
  const [form, setForm] = useState({
    email: "",
    producto: "",
    descripcion: "",
  });

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const [imagePublicId, setImagePublicId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [, forceUpdate] = useState(0);

  const validator = useRef(new SimpleReactValidator({ autoForceUpdate: { forceUpdate } }));

  const CLOUD_NAME = "dey84nqxw";
  const UPLOAD_PRESET = "ev-final";

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    setFile(f);
  };

  const uploadToCloudinary = async (fileToUpload, onProgress) => {
    if (!fileToUpload) return null;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("upload_preset", UPLOAD_PRESET);

      const xhr = new XMLHttpRequest();
      const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

      return await new Promise((resolve, reject) => {
        xhr.open("POST", url);

        xhr.upload.addEventListener("progress", (ev) => {
          if (ev.lengthComputable && onProgress) {
            const pct = Math.round((ev.loaded / ev.total) * 100);
            onProgress(pct);
          }
        });

        xhr.onreadystatechange = () => {
          if (xhr.readyState === 4) {
            if (xhr.status >= 200 && xhr.status < 300) {
              const resp = JSON.parse(xhr.responseText);
              resolve({ url: resp.secure_url, public_id: resp.public_id });
            } else {
              reject(new Error("Error subiendo imagen: " + xhr.statusText));
            }
          }
        };

        xhr.send(formData);
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate(n => n + 1);
      return;
    }

    setSaving(true);

    try {
      let uploaded = null;
      if (file && !imageUrl) {
        uploaded = await uploadToCloudinary(file, (pct) => {
        });
        setImageUrl(uploaded.url);
        setImagePublicId(uploaded.public_id);
      }

      const docRef = await addDoc(collection(db, "solicitudes"), {
        email: form.email,
        producto: form.producto,
        descripcion: form.descripcion,
        imageUrl: uploaded ? uploaded.url : imageUrl || null,
        imagePublicId: uploaded ? uploaded.public_id : imagePublicId || null,
        createdAt: serverTimestamp()
      });

      alert("Solicitud enviada. ID: " + docRef.id);
      setForm({ email: "", producto: "", descripcion: "" });
      setFile(null);
      setImageUrl(null);
      setImagePublicId(null);
      validator.current.hideMessages();
    } catch (err) {
      console.error("Error guardando solicitud:", err);
      alert("Error al enviar la solicitud. Revisa la consola.");
    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="mt-4">
      <h2 className="mb-3">Enviar solicitud de producto</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="form-control"
            placeholder="usuario@ejemplo.com"
          />
          {validator.current.message('email', form.email, 'required|email')}
        </div>

        <div className="mb-3">
          <label className="form-label">Nombre del producto</label>
          <input
            name="producto"
            value={form.producto}
            onChange={handleChange}
            className="form-control"
            placeholder="Ej: Camiseta Azul"
          />
          {validator.current.message('producto', form.producto, 'required|min:2')}
        </div>

        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            className="form-control"
            rows="4"
            placeholder="Describe brevemente el producto..."
          />
          {validator.current.message('descripcion', form.descripcion, 'required|min:10')}
        </div>

        <div className="mb-3">
          <label className="form-label">Adjuntar imagen (opcional)</label>
          <input type="file" accept="image/*" onChange={handleFileChange} className="form-control" />
          {uploading && <small className="form-text text-muted">Subiendo imagen...</small>}
          {imageUrl && (
            <div className="mt-2">
              <img src={imageUrl} alt="preview" style={{ maxWidth: 200, borderRadius: 6 }} />
            </div>
          )}
        </div>

        <button
          className="btn btn-success"
          type="submit"
          disabled={saving || uploading}
        >
          {saving ? "Enviando..." : "Enviar solicitud"}
        </button>
      </form>
    </div>
  );
}