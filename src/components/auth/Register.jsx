import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

export default function Register(){
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      alert("Usuario registrado");
      setForm({ email: "", password: "" });
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="card p-3">
      <h3>Registro usuario</h3>
      <form onSubmit={handleSubmit}>
        <input name="email" value={form.email} onChange={handleChange} className="form-control mb-2" placeholder="Email"/>
        <input name="password" value={form.password} onChange={handleChange} type="password" className="form-control mb-2" placeholder="Contraseña"/>
        <button className="btn btn-primary" type="submit">Registrar</button>
      </form>
    </div>
  );
}