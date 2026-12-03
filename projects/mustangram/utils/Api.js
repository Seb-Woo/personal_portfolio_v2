class Api {
  constructor(baseURL) {
    this._baseURL = baseURL.replace(/\/$/, "");
  }

  async _request(path, options = {}) {
    const requestOptions = { ...options };
    if (options.body !== undefined) {
      requestOptions.headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      };
    }

    const response = await fetch(`${this._baseURL}${path}`, requestOptions);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  }

  getCards() {
    return this._request("/cards");
  }

  createCards(card) {
    return this._request("/cards", {
      method: "POST",
      body: JSON.stringify(card),
    });
  }

  updateCard(id, card) {
    return this._request(`/cards/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(card),
    });
  }

  deleteCard(id) {
    return this._request(`/cards/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  }
}

export default Api;
