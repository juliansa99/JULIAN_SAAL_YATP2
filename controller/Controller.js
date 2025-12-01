class Controller {

  constructor(service) {
    this.service = service;
  }

  registrarOActualizar = async (req, res) => {
    try {
      const resultado = await this.service.registrarOActualizarCorredor(req.body);
      res.status(201).send(resultado);
    } catch (error) {
      res.status(400).send({ errorMsg: error.message });
    }
  };

  listarTodos = async (req, res) => {
    try {
      const datos = await this.service.obtenerTodos();
      res.status(200).send(datos);
    } catch (error) {
      res.status(400).send({ errorMsg: error.message });
    }
  };

}

export default Controller;
