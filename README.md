# App con Express, Multer, EJS y MongoDB

## Stack

- **Express** — servidor web
- **Multer** — subida de archivos
- **EJS** — vistas
- **Mongoose** — conexión a MongoDB
- **dotenv** — variables de entorno

## Estructura

```
multer/
├── app.js               # Entrada de la app (en raíz, legacy)
├── package.json
├── .env                 # Variables de entorno (no subir a git)
├── public/
│   └── styles.css
├── uploads/             # Imágenes subidas (generado automáticamente)
└── src/
    ├── app.js           # Entrada principal
    ├── config/
    │   ├── db.js        # Conexión a MongoDB
    │   └── multer.js    # Configuración de Multer
    ├── controllers/
    │   └── postController.js
    ├── models/
    │   └── Post.js
    ├── routes/
    │   └── postRoutes.js
    └── views/
        └── index.ejs
```

## Instalación

```bash
npm i
```

## Arrancar

```bash
npm start
```

Abre en el navegador: `http://localhost:3000`

## Qué hace

- Muestra un formulario para subir un texto y una imagen.
- Guarda la imagen en `uploads/` con un timestamp como prefijo para evitar nombres repetidos.
- Guarda en MongoDB el texto y el nombre del archivo.
- Lista todos los posts guardados.
- Si falta el texto o la imagen, muestra el error en la misma página sin perder los posts.

---

## Cheatsheet de Multer

### Instalación

```bash
npm i multer
```

### Configuración básica (diskStorage)

```js
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // carpeta destino
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`), // nombre del archivo
});

const upload = multer({ storage });
```

### Subir un solo archivo

```js
// El string debe coincidir con el name del input en el formulario
router.post("/ruta", upload.single("campo"), controller);
// Disponible en: req.file
```

### Subir varios archivos

```js
router.post("/ruta", upload.array("imagenes", 5), controller); // máx 5
// Disponible en: req.files
```

### Subir campos mixtos

```js
router.post("/ruta", upload.fields([
  { name: "avatar", maxCount: 1 },
  { name: "galeria", maxCount: 4 },
]), controller);
// Disponible en: req.files.avatar, req.files.galeria
```

### Filtrar por tipo de archivo

```js
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);  // aceptar
    } else {
      cb(null, false); // rechazar sin error
    }
  },
});
```

### Limitar tamaño

```js
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
});
```

### Formulario HTML mínimo

```html
<form action="/ruta" method="POST" enctype="multipart/form-data">
  <input type="text" name="campo" />
  <input type="file" name="imagen" accept="image/*" />
  <button type="submit">Enviar</button>
</form>
```

> `enctype="multipart/form-data"` es obligatorio para enviar archivos.  
> `accept="image/*"` filtra en el navegador, pero no es validación real.

### req.file — propiedades útiles

| Propiedad      | Descripción                        |
|----------------|------------------------------------|
| `originalname` | Nombre original del archivo        |
| `filename`     | Nombre con el que se guardó        |
| `mimetype`     | Tipo MIME (e.g. `image/jpeg`)      |
| `size`         | Tamaño en bytes                    |
| `path`         | Ruta completa donde se guardó      |

