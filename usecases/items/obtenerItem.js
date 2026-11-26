import AppError from "../../errors/AppError.js";

async function obtenerItem(id, itemsDao) {
  const item = await itemsDao.getById(id);
  if (!item) throw new AppError("No existe un item con ese id", 404);
  return item;
}

export default obtenerItem;
