async function listarItems(filtros, itemsDao) {
  return itemsDao.getAll(filtros);
}

export default listarItems;
