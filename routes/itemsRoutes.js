import { Router } from "express";
import validate, {
  validateParams,
  validateQuery,
} from "../middlewares/validate.js";
import {
  createItemSchema,
  updateItemSchema,
  itemIdParamSchema,
  queryItemsSchema,
} from "../schemas/itemSchema.js";

function createItemsRouter(controller) {
  const router = Router();

  router.get("/", validateQuery(queryItemsSchema), controller.list);
  router.post("/", validate(createItemSchema), controller.create);
  router.get("/:id", validateParams(itemIdParamSchema), controller.get);
  router.put(
    "/:id",
    validateParams(itemIdParamSchema),
    validate(updateItemSchema),
    controller.update
  );
  router.delete("/:id", validateParams(itemIdParamSchema), controller.remove);

  return router;
}

export default createItemsRouter;
