const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  // mongoose.set("bufferCommands", false); //Mongoose falle rápido si Mongo no está disponible.

  try {
    await mongoose.connect(MONGO_URI);
    console.log("Mongo conectado");
  } catch (error) {
    console.log("Error conectando a Mongo:", error.message);
  }
};

module.exports = connectDB;
