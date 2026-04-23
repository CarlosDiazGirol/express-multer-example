const Post = require("../models/Post");

const mostrarInicio = async (req, res) => {
  try {
    const posts = (await Post.find().sort()).reverse();
    res.render("index", { posts, error: null });
  } catch (error) {
    res.render("index", { posts: [], error: "No se ha podido leer la BBDD", });
  }
};

const crearPost = async (req, res) => {
  if (!req.body.texto || !req.file) {
    try {
      const posts = (await Post.find().sort()).reverse();
      return res.render("index", { posts, error: "Falta texto o imagen" });
    } catch (error) {
      return res.render("index", { posts: [], error: "Falta texto o imagen",
      });
    }
  }

  try {
    await Post.create({
      texto: req.body.texto,
      imagen: req.file.filename,
    });

    res.redirect("/");
  } catch (error) {
    res.send("No se ha podido guardar en MongoDB. Comprueba la conexion.");
  }
};

module.exports = {
  mostrarInicio,
  crearPost,
};
