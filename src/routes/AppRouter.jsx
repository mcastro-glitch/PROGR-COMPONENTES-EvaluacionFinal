import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import ListaProductos from "../components/productos/ListaProductos";
import FormSolicitud from "../components/formulario/FormSolicitud";
import SolicitudList from "../components/formulario/SolicitudList";
import Login from "../components/auth/Login";
import Register from "../components/auth/Register";
import UploadImage from "../components/SubidadeArchivos/UploadImage";
import ImageList from "../components/SubidadeArchivos/ImageList";


export default function AppRouter() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ListaProductos />} />
          <Route path="/productos" element={<ListaProductos />} />
          <Route path="/form" element={<FormSolicitud />} />
          <Route path="/solist" element={<SolicitudList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/subirimagen" element= {<UploadImage />}/>
          <Route path="/listaimagenes" element={<ImageList />}/>
        </Routes>
      </div>
    </>
  );
}
