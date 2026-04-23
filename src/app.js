require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, "..", "public");
const viewsDir = path.join(__dirname, "views");
const uploadsDir = path.join(__dirname, "..", "uploads");

app.set("view engine", "ejs");
app.set("views", viewsDir);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicDir));
app.use("/uploads", express.static(uploadsDir));
app.use("/", postRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
};

startServer();
