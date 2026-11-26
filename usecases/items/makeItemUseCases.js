import crearItem from "./crearItem.js";
import listarItems from "./listarItems.js";
import obtenerItem from "./obtenerItem.js";
import actualizarItem from "./actualizarItem.js";
import eliminarItem from "./eliminarItem.js";

// Recibe las dependencias y devuelve los casos de uso ya "armados".
function makeItemUseCases({ itemsDao, mailService }) {
  return {
    crearItem: (data) => crearItem(data, itemsDao, mailService),
    listarItems: (filtros) => listarItems(filtros, itemsDao),
    obtenerItem: (id) => obtenerItem(id, itemsDao),
    actualizarItem: (id, data) => actualizarItem(id, data, itemsDao),
    eliminarItem: (id) => eliminarItem(id, itemsDao),
  };
}

export default makeItemUseCases;
