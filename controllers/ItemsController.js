// Traduce HTTP → caso de uso. Sin reglas de negocio.
// (Express 5 manda solo los errores de funciones async al errorHandler.)
class ItemsController {
  constructor(itemUseCases) {
    this.itemUseCases = itemUseCases;
  }

  list = async (req, res) => {
    res.status(200).json(await this.itemUseCases.listarItems(req.query));
  };

  get = async (req, res) => {
    res.status(200).json(await this.itemUseCases.obtenerItem(req.params.id));
  };

  create = async (req, res) => {
    res.status(201).json(await this.itemUseCases.crearItem(req.body));
  };

  update = async (req, res) => {
    res
      .status(200)
      .json(await this.itemUseCases.actualizarItem(req.params.id, req.body));
  };

  remove = async (req, res) => {
    await this.itemUseCases.eliminarItem(req.params.id);
    res.status(204).send();
  };
}

export default ItemsController;
