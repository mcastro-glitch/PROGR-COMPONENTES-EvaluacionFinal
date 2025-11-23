# Proyecto Final: React + Firebase + Cloudinary + Cordova (APK)

Este proyecto corresponde a una aplicación web desarrollada con **React**, integrada con **Firebase Firestore** para almacenamiento de datos, **Cloudinary** para carga de imágenes y un entorno **Cordova** para empaquetar la aplicación como APK para Android.

La estructura final del proyecto sigue el esquema:

```
ev-final/
├─ node-modules/
├─ src/
├─ public/
├─ package.json
├─ README.md
├─ mobile/
│   └─ app/
        ├─ node-modules/
│       ├─ platforms/
│       ├─ plugins/
│       ├─ www/            <-- aquí se copia el build de React
│       └─ config.xml
```

---

## Tecnologías utilizadas

- **React 18** — Frontend principal
- **SimpleReactValidator** — Validaciones de formularios
- **Firebase Firestore** — Base de datos NoSQL
- **Cloudinary** — Almacenamiento de imágenes (ya que el servicio Firebase Storage es de pago)
- **Bootstrap 5** — Estilos y layout responsive
- **Cordova + Android SDK** — Generación APK


---

# 1. Estructura del Proyecto

### **1.1. Frontend (React)**  
Se encuentra en `ev-final/`.

Funcionalidades principales:
- Lista de productos con imágenes escaladas.
- Carrito de compras con:
  - Agregar elemento
  - Quitar elemento
  - Limpiar carrito
  - Total en vivo
- Formulario de solicitudes:
  - Email
  - Nombre del producto
  - Descripción
  - Carga de imagen a Cloudinary
  - Guarda datos en Firestore
- Módulo de listado de solicitudes desde Firestore.
- Subida y visualización de imágenes usando Cloudinary + Firestore.
- Navegación SPA con React Router.

---

# 2. Componentes principales

## **2.1. FormSolicitud.jsx**
Formulario que permite al usuario enviar una solicitud con:
- Correo electrónico  
- Nombre del producto  
- Descripción  
- Imagen adjunta (Cloudinary)

El formulario valida los campos y guarda en Firestore:
```json
{
  "email": "",
  "producto": "",
  "descripcion": "",
  "imageUrl": "",
  "createdAt": timestamp
}
```

---

## **2.2. ImageList.jsx**
Lista todas las imágenes almacenadas en Firestore con su URL proveniente de Cloudinary.

---

## **2.3. UploadImage.jsx**
Carga imágenes directamente a Cloudinary (unsigned preset) y registra los metadatos en Firestore.

---

## **2.4. SolicitudList.jsx**
Muestra todas las solicitudes guardadas en Firestore.
Incluye:
- Imagen
- Email
- Producto
- Descripción
- Fecha

---

# 3. Firebase Firestore

Colecciones utilizadas:

| Colección     | Descripción |
|---------------|-------------|
| `imagenes`    | Guarda la metadata de imágenes subidas |
| `solicitudes` | Guarda las solicitudes del formulario |

Cada documento se crea con `serverTimestamp()` para tener fecha real del servidor.

---

# 4. Cloudinary

Se usa **subida sin firma (unsigned)** mediante:

```
POST https://api.cloudinary.com/v1_1/<cloud-name>/image/upload
```

Valores configurados en el proyecto:
- **cloudName** = `dey84nqxw`
- **uploadPreset** = `ev-final`

Los archivos se cargan directamente desde el navegador sin exponer API keys.

---

# 5. Exportación a APK con Cordova

El entorno Cordova se encuentra en:

```
ev-final/mobile/app/
```

El build de React se copia automáticamente a:

```
ev-final/mobile/app/www/
```

---

# 6. Scripts disponibles

En `package.json`:

```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "copy:build": "powershell -ExecutionPolicy Bypass -File ./copy-build-to-mobile.ps1",
  "build:mobile": "npm run build && npm run copy:build",
  "cordova:build": "cd mobile/app && cordova build android --release",
  "android:release": "npm run build:mobile && npm run cordova:build"
}
```

---

# 7. Generar APK (paso a paso)

## 7.1 Crear build de React
```
npm run build
```

## 7.2 Copiar al proyecto móvil Cordova
```
npm run copy:build
```

## 7.3 Construir APK sin firmar
```
npm run cordova:build
```

Ruta del APK generado:
```
mobile/app/platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk
```

---

# 8. Firma del APK

### 8.1 Crear keystore
```
keytool -genkey -v -keystore my-release-key.keystore -alias myalias -storepass 123456 -keypass 123456 -keyalg RSA -keysize 2048 -validity 10000
```

### 8.2 Alinear APK
```
zipalign 4 app-release-unsigned.apk app-release-aligned.apk
```

### 8.3 Firmar APK
```
apksigner sign --ks my-release-key.keystore app-release-aligned.apk
```

---

# 9. Instalar en dispositivo físico

Con el dispositivo conectado por USB:
```
adb install -r app-release-aligned.apk
```

---

# 10. Autores
Proyecto realizado por **Manuel Castro** y **Valiant Betancourt**, como entrega final de **Programación de componentes**.

---