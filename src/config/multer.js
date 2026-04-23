const path = require("path");
const fs = require("fs");
const multer = require("multer");

const uploadsDir = path.join(__dirname, "..", "..", "uploads");
// Crea la carpeta uploads si no existe (sin fallar si ya existe).
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  // Guarda siempre los archivos en la carpeta uploads.
  destination: (req, file, cb) => cb(null, uploadsDir),
  // Evita choques de nombres añadiendo un timestamp al nombre original.
  filename: (req, file, cb) => {
    const safeName = file.originalname.split(" ").join("-");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

module.exports = multer({ storage });
