class Middleware {
  validarCorredor({ id, latitud, longitud }) {

    if (!id || id.length !== 6) {
      throw new Error("El id debe tener 6 caracteres ");
    }

    if (!Number.isFinite(latitud)) {
      throw new Error("La latitud debe ser numérica");
    }

    if (!Number.isFinite(longitud)) {
      throw new Error("La longitud debe ser numérica");
    }
  }
}

export default Middleware;
