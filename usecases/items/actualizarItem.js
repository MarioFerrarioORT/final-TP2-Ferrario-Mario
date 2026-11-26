import AppError from "../../errors/AppError.js";

async function actualizarItem(id, data, itemsDao) {
  if (!(await itemsDao.getById(id)))
    throw new AppError("No existe un item con ese id", 404);

  if (data.nombre) {
    const otro = await itemsDao.getByNombre(data.nombre);
    if (otro && otro.id !== id)
      throw new AppError(
        `Ya existe un item con el nombre "${data.nombre}"`,
        409
      );
  }
  return itemsDao.update(id, data);
}

export default actualizarItem;
