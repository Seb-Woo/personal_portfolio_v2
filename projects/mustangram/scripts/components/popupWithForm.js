import Popup from "./popup.js";

const values = {};

class PopupWithForm extends Popup {
  constructor(selector, handleSubmit) {
    super(selector);
    this._handleSubmit = handleSubmit;
    this._form = this._element.querySelector(".form");
    this._inputs = this._element.querySelectorAll(".form__input");
  }

  getInputValues() {
    this._inputs.forEach((input) => {
      values[input.name] = input.value;
    });
  }

  showMeTheArray() {
    e.preventDefault();
    this.getInputValues();
    console.log(this._inputs);
    console.log(values);
    console.log(values["link"]);
  }

  setEventListeners() {
    super.setEventListeners();
    this._form.addEventListener("submit", (e) => {
      e.preventDefault();
      api.createCards(data);

      const values = this.getInputValues();
      console.log(values);
      this._handleSubmit();
      this.close();
    });
  }
}

export default PopupWithForm;
