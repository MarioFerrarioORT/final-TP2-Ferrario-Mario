import ItemsMemoryDao from "./items/ItemsMemoryDao.js";

// Una sola instancia de cada DAO: todos comparten los mismos datos.
const itemsDao = new ItemsMemoryDao();

function getItemsDao() {
  return itemsDao;
}

export { getItemsDao };
