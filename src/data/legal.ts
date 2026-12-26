// La LSSI (art. 10) pide nombre, NIF, domicilio y correo en webs que ofrecen servicios.
// En cuanto `nif` y `address` tengan valor, /aviso-legal/ se publica sola y sale en el pie.
export const legal = {
  nif: '',
  address: '',
  get ready() {
    return Boolean(this.nif && this.address);
  },
};
