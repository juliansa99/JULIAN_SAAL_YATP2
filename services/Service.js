class Service {
  constructor(dao, middleware) {
    this.dao = dao;
    this.middleware = middleware;
  }

  distanciaGPS(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1Rad) *
      Math.cos(lat2Rad) *
      Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  obtenerTodos = async () => {
    return await this.dao.obtenerTodos();
  };

  registrarOActualizarCorredor = async (data) => {
    this.middleware.validarCorredor(data);

    const { id, latitud, longitud } = data;

    const corredorExistente = await this.dao.buscarPorId(id);

    let corredorProcesado;

    if (!corredorExistente) {
      corredorProcesado = await this.dao.crear({ id, latitud, longitud });
    } else {
      corredorProcesado = await this.dao.actualizar(id, latitud, longitud);
    }

    const corredores = await this.dao.obtenerTodos();
    const alertas = [];

    for (let c of corredores) {
      if (c.id !== id) {
        const distancia = this.distanciaGPS(
          latitud,
          longitud,
          c.latitud,
          c.longitud
        );

        if (distancia < 50) {
          alertas.push(c.id);
        }
      }
    }

    return { corredor: corredorProcesado, alertas };
  };
}

export default Service;
