import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

export default function UploadImage() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const CLOUD_NAME = "dey84nqxw";
  const UPLOAD_PRESET = "ev-final";

  const handleFile = (e) => setFile(e.target.files[0]);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) return alert("Selecciona una imagen");

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Error subiendo la imagen a Cloudinary");

      const data = await res.json();
      const url = data.secure_url;

      await addDoc(collection(db, "imagenes"), {
        nombre: file.name,
        url,
        public_id: data.public_id,
        createdAt: serverTimestamp(),
      });

      alert("Imagen subida y guardada en Firestore correctamente");

      setFile(null);
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Error al subir: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mt-4">
      <h3>Subir imagen</h3>

      <form onSubmit={handleUpload}>
        <input type="file" accept="image/*" onChange={handleFile} />

        <button className="btn btn-primary mt-2" disabled={uploading}>
          {uploading ? "Subiendo..." : "Subir imagen"}
        </button>
      </form>
    </div>
  );
}