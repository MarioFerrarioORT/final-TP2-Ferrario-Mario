import Item from "../models/Item.js";

// El DAO solo guarda y busca: las reglas de negocio van en los casos de uso.
class ItemsMemoryDao {
  constructor() {
    this.items = new Map();
    this.nextId = 1;
  }

  async create(data) {
    const item = new Item({ id: this.nextId++, ...data });
    this.items.set(item.id, item);
    return { ...item };
  }

  async getAll({ nombre } = {}) {
    let lista = [...this.items.values()];
    if (nombre)
      lista = lista.filter((i) =>
        i.nombre.toLowerCase().includes(nombre.toLowerCase())
      );
    return lista.map((i) => ({ ...i }));
  }

  async getById(id) {
    const item = this.items.get(id);
    return item ? { ...item } : null;
  }

  async getByNombre(nombre) {
    const item = [...this.items.values()].find(
      (i) => i.nombre.toLowerCase() === nombre.toLowerCase()
    );
    return item ? { ...item } : null;
  }

  async update(id, data) {
    const actual = this.items.get(id);
    if (!actual) return null;
    const actualizado = new Item({ ...actual, ...data, id });
    this.items.set(id, actualizado);
    return { ...actualizado };
  }

  async delete(id) {
    return this.items.delete(id);
  }
}

export default ItemsMemoryDao;
