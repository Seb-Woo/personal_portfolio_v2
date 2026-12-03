import Popup from "./popup.js";

class PopupWithImage extends Popup {
  constructor(selector, handleSubmit) {
    super(selector);
    this._handleSubmit = handleSubmit;
    this._form = this._popupElement?.querySelector(".popup__form");
    this._input = this._form?.querySelector(".popup__input");
  }

  getInputValues() {
    const values = {};
    if (this._input) values[this._input.name] = this._input.value;
    return values;
  }
}

export default PopupWithImage;
