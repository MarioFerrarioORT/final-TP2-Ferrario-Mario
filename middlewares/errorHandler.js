import AppError from "../errors/AppError.js";

function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ errorMsg: err.message });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ errorMsg: "El JSON enviado es inválido" });
  }
  console.error("Error no controlado:", err);
  return res.status(500).json({ errorMsg: "Error interno del servidor" });
}

export default errorHandler;
