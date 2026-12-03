class Section {
  constructor({ items, renderer }, containerSelector) {
    this._items = items;
    this._renderer = renderer;
    this._container = document.querySelector(containerSelector);
  }

  renderItems(items = this._items) {
    if (!this._container) {
      throw new Error("No se encontró el contenedor de la sección.");
    }

    this._items = items;
    this._container.innerHTML = "";
    this._items.forEach((item) => {
      const element = this._renderer(item);
      if (element) this._container.append(element);
    });
  }

  addItem(element) {
    if (!this._container) {
      throw new Error("No se encontró el contenedor de la sección.");
    }

    this._container.prepend(element);
  }
}

export default Section;
