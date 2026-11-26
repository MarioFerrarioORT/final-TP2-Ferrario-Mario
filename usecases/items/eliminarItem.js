import AppError from "../../errors/AppError.js";

async function eliminarItem(id, itemsDao) {
  if (!(await itemsDao.delete(id)))
    throw new AppError("No existe un item con ese id", 404);
}

export default eliminarItem;
