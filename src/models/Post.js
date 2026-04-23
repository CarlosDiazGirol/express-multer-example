const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  texto: {
    type: String,
    required: true,
  },
  imagen: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Post", postSchema);
