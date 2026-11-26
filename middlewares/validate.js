import AppError from "../errors/AppError.js";

function check(target, schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const motivo = result.error.issues.map((i) => i.message).join("; ");
      return next(new AppError(motivo, 400));
    }
    if (target === "query") {
      // En Express 5 req.query no se puede reasignar: se redefine la propiedad
      Object.defineProperty(req, "query", {
        value: result.data,
        writable: true,
        configurable: true,
      });
    } else {
      req[target] = result.data;
    }
    next();
  };
}

const validate = (schema) => check("body", schema);
const validateParams = (schema) => check("params", schema);
const validateQuery = (schema) => check("query", schema);

export default validate;
export { validateParams, validateQuery };
