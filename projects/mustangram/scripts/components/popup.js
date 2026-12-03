class Popup {
  constructor(selector) {
    this._popupElement = document.querySelector(selector);
    this._closeButton = this._popupElement?.querySelector(
      ".popup_close_user, .popup_close_card",
    );
  }

  open() {
    this._popupElement?.classList.add("popup_open");
  }

  close() {
    this._popupElement?.classList.remove("popup_open");
  }

  setEventListeners() {
    this._closeButton?.addEventListener("click", () => this.close());
    this._popupElement?.addEventListener("click", (event) => {
      if (event.target === this._popupElement) this.close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.close();
    });
  }
}

export default Popup;
