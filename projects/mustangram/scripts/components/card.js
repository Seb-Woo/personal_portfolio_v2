class Card {
  constructor(data, selector = "#card_template") {
    this._data = data;
    this._template = document.querySelector(selector);
  }

  generateCard() {
    if (!this._template) return null;

    const fragment = this._template.content.cloneNode(true);
    const card = fragment.querySelector(".card");
    if (!card) return null;

    card.querySelector(".card_title").textContent = this._data.title || "";
    card.querySelector(".card_description").textContent =
      this._data.description || "";
    card.querySelector(".card_image").src =
      this._data.link || "./images/chasis.png";
    card.querySelector(".card_image").alt = this._data.title || "Mustang";

    const year = card.querySelector(".card_year");
    if (year) year.textContent = this._data.year || "";
    return card;
  }

  /*render(container) {
    const card = this.generateCard();
    if (card) container?.prepend(card);
  }*/
}

export default Card;
