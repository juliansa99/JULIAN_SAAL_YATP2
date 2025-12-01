class Dao {
  corredores = [];

  obtenerTodos = async () => {
    return this.corredores;
  };

  buscarPorId = async (id) => {
    return this.corredores.find(c => c.id === id);
  };

  crear = async (data) => {
    this.corredores.push(data);
    return data;
  };

  actualizar = async (id, latitud, longitud) => {
    const corredor = this.corredores.find(c => c.id === id);
    corredor.latitud = latitud;
    corredor.longitud = longitud;
    return corredor;
  };
}

export default Dao;
