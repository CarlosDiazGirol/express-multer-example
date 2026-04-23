const express = require("express");
const { mostrarInicio, crearPost } = require("../controllers/postController");
const upload = require("../config/multer");

const router = express.Router();

router.get("/", mostrarInicio);
//imagen es el nombre del formulario de la imagen
router.post("/crear", upload.single("imagen"), crearPost);

module.exports = router;
