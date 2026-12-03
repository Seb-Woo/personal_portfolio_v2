class UserInfo {
  constructor(selector) {
    this._selector = selector;
    this._element = document.querySelector(this._selector);
    this._pofile_name = this._element.querySelector(".profile_name");
    this._profile_description = this._element.querySelector(
      ".profile_description",
    );

    /** Tema de performance, LAS PROPIEDADES SE PUEDEN CREAR EN
     * EL CONSTRUCTOR O EN ALGUN EVENTO. NO SON ESPECIFICAS DEL CONSTRUCTOR
     */
  }

  setUserInfo({ name, description }) {
    this._pofile_name.textContent = name;
    this._profile_description.textContent = description;
  }

  getUserInfo() {
    const name = this._pofile_name.textContent;
    const description = this._profile_description.textContent;
    return { name, description };
  }
}

export default UserInfo;

/* this._element 
 <div class="top-left">
            <h2 class="profile_name">Sebastian Woo Ramirez</h2>
            <h3 class="profile_description">Creador de esta pagina</h3>
            <button class="user_info_edit">Editar Perfil</button>
          </div> */
