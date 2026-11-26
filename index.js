import express from "express";
import { PORT } from "./config/config.js";
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";
import buildContainer from "./container/container.js";

const app = express();
app.use(logger);
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use(buildContainer());

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
);
