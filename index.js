const express = require("express");
const sequelize = require("./config/database");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/AuthRoute.js");
const usuarioRoutes = require("./routes/usuarioRoutes");
const recetaRoutes = require("./routes/recetaRoutes");
const recetaI18nRoutes = require("./routes/receta_i18nRoutes");
const pasoRoutes = require("./routes/pasoRoutes");
const ingredienteRoutes = require("./routes/ingredienteRoutes");
const unidadRoutes = require("./routes/unidadRoutes");
const recetaIngredienteRoutes = require("./routes/receta_ingredienteRoutes");
const resenaRoutes = require("./routes/resenaRoutes");
const categoriaRoutes = require("./routes/categoriaRoutes");
const recetaCategoriaRoutes = require("./routes/receta_categoriaRoutes");
const recetaAutorRoutes = require("./routes/receta_autorRoutes");
const planSuscripcionRoutes = require("./routes/plan_suscripcionRoutes");
const suscripcionRoutes = require("./routes/suscripcionRoutes");
const usuarioRecetaCompradaRoutes = require("./routes/usuario_receta_compradaRoutes");
const procesoRoutes = require("./routes/procesoRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: "5mb" }));
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Use routes
app.use("/api", authRoutes);
app.use("/api", usuarioRoutes);
app.use("/api", recetaRoutes);
app.use("/api", recetaI18nRoutes);
app.use("/api", pasoRoutes);
app.use("/api", ingredienteRoutes);
app.use("/api", unidadRoutes);
app.use("/api", recetaIngredienteRoutes);
app.use("/api", resenaRoutes);
app.use("/api", categoriaRoutes);
app.use("/api", recetaCategoriaRoutes);
app.use("/api", recetaAutorRoutes);
app.use("/api", planSuscripcionRoutes);
app.use("/api", suscripcionRoutes);
app.use("/api", usuarioRecetaCompradaRoutes);
app.use("/api/procesos", procesoRoutes);

// 404 Handler
app.use((req, res, next) => {
  const error = new Error("Ruta no encontrada");
  error.status = 404;
  next(error);
});

const PORT = process.env.PORT || 3000;

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log("Database connection has been established successfully.");
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });
