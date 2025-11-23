import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

export default function Login(){
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      alert("Autenticado");
      setForm({ email: "", password: "" });
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="card p-3">
      <h3>Ingreso usuario</h3>
      <form onSubmit={handleSubmit}>
        <input name="email" value={form.email} onChange={handleChange} className="form-control mb-2" placeholder="Email"/>
        <input name="password" value={form.password} onChange={handleChange} type="password" className="form-control mb-2" placeholder="Contraseña"/>
        <button className="btn btn-primary" type="submit">Ingresar</button>
      </form>
    </div>
  );
}