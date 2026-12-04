class FormValidator {
  constructor(formSelector, validationMessages = {}) {
    this._form = document.querySelector(formSelector);
    if (!this._form) {
      throw new Error(`No se encontró el formulario "${formSelector}".`);
    }

    this._inputs = Array.from(this._form.querySelectorAll("input, textarea"));
    this._inputErrors = new Map();
    this._validationMessages = validationMessages;

    this._inputs.forEach((input) => {
      const errorElement = document.createElement("span");
      errorElement.classList.add("form__input-error");
      errorElement.id = `${input.id}-error`;
      input.insertAdjacentElement("afterend", errorElement);
      input.setAttribute("aria-describedby", errorElement.id);
      input.setAttribute("aria-invalid", "false");
      this._inputErrors.set(input, errorElement);
    });
  }

  setEventListeners() {
    this._form.addEventListener("input", (event) => {
      if (this._inputErrors.has(event.target)) {
        this._checkInputValidity(event.target);
      }
    });
  }

  validate() {
    let isValid = true;

    this._inputs.forEach((input) => {
      if (!this._checkInputValidity(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  reset() {
    this._inputs.forEach((input) => {
      input.setCustomValidity("");
      input.classList.remove("form__input_invalid");
      input.setAttribute("aria-invalid", "false");

      const errorElement = this._inputErrors.get(input);
      errorElement.textContent = "";
      errorElement.classList.remove("form__input-error_active");
    });
  }

  _checkInputValidity(input) {
    const isRequiredAndEmpty = input.required && !input.value.trim();
    let validationMessage = isRequiredAndEmpty
      ? "Este campo es obligatorio."
      : "";

    if (!validationMessage && input.validity.rangeOverflow) {
      validationMessage =
        this._validationMessages[input.id]?.(input) || "";
    }

    input.setCustomValidity(validationMessage);

    const isValid = input.validity.valid;
    const errorElement = this._inputErrors.get(input);
    errorElement.textContent = isValid ? "" : input.validationMessage;
    errorElement.classList.toggle("form__input-error_active", !isValid);
    input.classList.toggle("form__input_invalid", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));

    return isValid;
  }
}

export default FormValidator;
