import { Router } from "express";
import { getItemsDao } from "../dao/daoFactory.js";
import createMailService from "../services/mailServiceFactory.js";
import makeItemUseCases from "../usecases/items/makeItemUseCases.js";
import ItemsController from "../controllers/ItemsController.js";
import createItemsRouter from "../routes/itemsRoutes.js";

// Composition Root: el ÚNICO lugar donde se crean y conectan las piezas.
function buildContainer() {
  // 1. Infraestructura
  const itemsDao = getItemsDao();
  const mailService = createMailService();

  // 2. Casos de uso (reciben la infraestructura)
  const itemUseCases = makeItemUseCases({ itemsDao, mailService });

  // 3. Controllers (reciben los casos de uso)
  const itemsController = new ItemsController(itemUseCases);

  // 4. Router principal
  const router = Router();
  router.use("/items", createItemsRouter(itemsController));
  return router;
}

export default buildContainer;
