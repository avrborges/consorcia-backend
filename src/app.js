const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { notFound } = require("./middlewares/notFound");
const { errorHandler } = require("./middlewares/errorHandler");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// ✅ Middlewares base
app.use(express.json());
app.use(morgan("dev"));

// ✅ CORS: permite a tu frontend (Vite) consumir la API
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  })
);

// ✅ Rutas
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);

// ✅ 404 + errores
app.use(notFound);
app.use(errorHandler);

module.exports = app;