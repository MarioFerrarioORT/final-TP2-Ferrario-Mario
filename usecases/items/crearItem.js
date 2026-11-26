import AppError from "../../errors/AppError.js";

async function crearItem(data, itemsDao, mailService) {
  if (await itemsDao.getByNombre(data.nombre)) {
    throw new AppError(`Ya existe un item con el nombre "${data.nombre}"`, 409);
  }
  const item = await itemsDao.create(data);

  // Si el mail falla, no rompe la operación
  try {
    await mailService.enviar({
      asunto: "Item creado",
      cuerpo: `Se creó "${item.nombre}" (id ${item.id})`,
    });
  } catch (err) {
    console.error("No se pudo enviar el mail:", err.message);
  }
  return item;
}

export default crearItem;
