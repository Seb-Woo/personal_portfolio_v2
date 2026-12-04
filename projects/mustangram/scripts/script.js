import Popup from "./components/popup.js";
import Card from "./components/card.js";
import Section from "./components/secction.js";
import FormValidator from "./components/FormValidator.js";
import Api from "../utils/api.js";

const api = new Api("https://6aec881ffc3b911e6fd54853.mockapi.io/api/v1");
window.api = api;

const popupController = new Popup("#popup_user");
popupController.setEventListeners();
const popupCard = document.querySelector("#popup_card");
const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".top_button");
const popupCloseCard = popupCard.querySelector(".popup_close_card");
const container = document.querySelector(".card_container");
const searchInput = document.querySelector("#search_input");
const layoutSelect = document.querySelector("#layout_select");
const sortToggle = document.querySelector("#sort_toggle");
const formButtonUser = document.querySelector("#form_button-user");
const formButtonCard = document.querySelector("#form_button-card");
const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");
const profileModelsCount = document.querySelector("#profile_models_count");
const profileLikesCount = document.querySelector("#profile_likes_count");
const profileYearRange = document.querySelector("#profile_year_range");

// ======= FORMULARIOS Y PREVIEW =======
const formProfile = document.querySelector("#form-profile");
const profileFormValidator = new FormValidator("#form-profile");
profileFormValidator.setEventListeners();
const profileNameInput = document.querySelector("#profile_name_input");
const profileDescriptionInput = document.querySelector(
  "#profile_description_input",
);
const profileImageInput = document.querySelector("#profile_image_input");
const previewProfileImage = document.querySelector("#preview_profile_image");
const previewProfileName = document.querySelector("#preview_profile_name");
const previewProfileDescription = document.querySelector(
  "#preview_profile_description",
);

const maxCardYear = new Date().getFullYear() + 2;
const formChar = document.querySelector("#form-player");
const cardFormValidator = new FormValidator("#form-player", {
  card_year_input: (input) =>
    `El año debe ser menor, actual o mayor que ${input.max} como maximo`,
});
cardFormValidator.setEventListeners();
const cardTitleInput = document.querySelector("#card_title_input");
const cardImageInput = document.querySelector("#card_image_input");
const cardDescriptionInput = document.querySelector("#card_description_input");
const cardYearInput = document.querySelector("#card_year_input");
if (cardYearInput) cardYearInput.max = String(maxCardYear);
const previewCardImage = document.querySelector("#preview_card_image");
const previewCardTitle = document.querySelector("#preview_card_title");
const previewCardDesc = document.querySelector("#preview_card_desc");
const previewCardYear = document.querySelector("#preview_card_year");
const previewCardLikes = document.querySelector("#preview_card_likes");
const previewCardComments = document.querySelector("#preview_card_comments");
const previewCardLikeButton = document.querySelector(
  "#preview_card .like_btn",
);
const previewCardSaveButton = document.querySelector(
  "#preview_card .save_btn",
);
const cardDetail = document.querySelector("#card-detail");
const cardDetailImage = document.querySelector("#card-detail-image");
const cardDetailTitle = document.querySelector("#card-detail-title");
const cardDetailYear = document.querySelector("#card-detail-year");
const cardDetailDescription = document.querySelector(
  "#card-detail-description",
);
const cardDetailClose = cardDetail.querySelector(".card_detail_close");

const sortLabelOld = document.querySelector("#sort_label_old");
const sortLabelNew = document.querySelector("#sort_label_new");
const toast = document.querySelector("#toast");
const appDialog = document.querySelector("#app-dialog");
const appDialogMessage = document.querySelector("#app-dialog-message");
const appDialogCancel = appDialog.querySelector(".app_dialog_cancel");
const appDialogConfirm = appDialog.querySelector(".app_dialog_confirm");
let pendingScrollId = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timerId);
  showToast.timerId = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function showAppDialog(message, { confirm = false } = {}) {
  appDialogMessage.textContent = message;
  appDialogCancel.hidden = !confirm;
  appDialogConfirm.textContent = confirm ? "Eliminar" : "Entendido";
  appDialog.returnValue = "";

  return new Promise((resolve) => {
    appDialog.addEventListener(
      "close",
      () => resolve(appDialog.returnValue === "confirm"),
      { once: true },
    );
    appDialog.showModal();
  });
}

let data = [
  {
    title: "1965 Fastback",
    year: 1965,
    link: "https://images.mecum.com/image/upload/c_fill,f_auto,g_center,q_auto,w_1600,h_899/v1733415126/auctions/SC25/1136384/974914.jpg?",
    description:
      "El Fastback amplió la gama del Mustang para el año-modelo 1965 con su techo inclinado y configuración 2+2. Se ofrecía con motores de seis cilindros y V8, incluido el 289; la mecánica exacta depende de cada ejemplar.",
    likes: 214,
    comments: 18,
    liked: false,
    saved: false,
  },
  {
    title: "Shelby GT350",
    year: 1965,
    link: "https://dealeraccelerate-all.s3.amazonaws.com/canepa/images/5/0/2/502/9122_65_shelby_gt350_01.jpg?AWSAccessKeyId=AKIAI7H25DZUWK7X4E3A&Signature=7vpx0vnkqxdE2qcfFqqxGwqHMD4%3D&Expires=2147385600",
    description:
      "Preparado por Shelby American para competir en SCCA, el GT350 de 1965 llevaba el V8 289 Hi-Po con ajustes de alto rendimiento y caja manual de cuatro velocidades. La suspensión, los frenos y el escape también recibían modificaciones para un manejo más deportivo.",
    likes: 342,
    comments: 27,
    liked: false,
    saved: false,
  },
  {
    title: "Shelby GT500",
    year: 1967,
    link: "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/09/1106516_11.jpeg",
    description:
      "En 1967 Shelby amplió la fórmula con el GT500 y su V8 big-block 428 FE, mayor que el 289 del GT350. La carrocería y los acabados Shelby lo distinguían del Mustang estándar; el equipamiento puede variar según el ejemplar.",
    likes: 486,
    comments: 33,
    liked: false,
    saved: false,
  },
  {
    title: "Eleanor Tribute",
    year: 1967,
    link: "https://www.mustangspecs.com/wp-content/uploads/2023/10/Ford_Mustang_GT500_Eleanor-102-tiny-2048x0-1.jpg",
    description:
      "Eleanor es una interpretación cinematográfica del Mustang fastback de 1967, popularizada por la película Gone in 60 Seconds (2000). No fue una versión de fábrica: las réplicas usan conversiones y componentes distintos, por lo que el motor y las prestaciones dependen de cada construcción.",
    likes: 298,
    comments: 22,
    liked: false,
    saved: false,
  },
  {
    title: "California Special",
    year: 1968,
    link: "https://thumbor-production-auction.hemmings.com/239229/68-mustang-gtcs.jpg",
    description:
      "El GT/CS fue una edición regional de 1968 inspirada en los Shelby, creada para distribuidores de California y estados cercanos. Se reconoce por sus tomas laterales, emblemas GT/CS y luces traseras secuenciales; la mecánica dependía de la configuración elegida.",
    likes: 190,
    comments: 12,
    liked: false,
    saved: false,
  },
  {
    title: "Boss 429",
    year: 1969,
    link: "https://www.mustangspecs.com/wp-content/uploads/2020/06/1969-Boss-429.jpg",
    description:
      "Ford desarrolló el Boss 429 para homologar su V8 429 de competición NASCAR. El motor de gran cilindrada, con cámaras de combustión tipo semi-hemi, requirió modificaciones de Kar-Kraft para caber en el Mustang. Se produjo en cantidades limitadas durante 1969 y 1970.",
    likes: 403,
    comments: 29,
    liked: false,
    saved: false,
  },
  {
    title: "Mach 1",
    year: 1969,
    link: "https://www.beverlyhillscarclub.com/galleria_images/14878/14878_main_l.jpg",
    description:
      "El Mach 1 debutó en 1969 como paquete deportivo para el Mustang SportsRoof. Podía pedirse con varios V8, incluido el 428 Cobra Jet; la toma de aire tipo shaker y otros detalles dependían de la motorización y las opciones.",
    likes: 266,
    comments: 21,
    liked: false,
    saved: false,
  },
  {
    title: "Boss 302",
    year: 1970,
    link: "https://barnfinds.com/wp-content/uploads/2023/08/1969-Ford-Mustang-Boss-302-Photo-2-e1693258367890-630x390.jpg",
    description:
      "El Boss 302 se concibió para que Ford compitiera en la serie Trans-Am. Su V8 302 de altas revoluciones, culatas de alto flujo y puesta a punto de suspensión lo distinguían; el modelo 1970 continuó la receta con cambios de estilo y mejoras.",
    likes: 315,
    comments: 25,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang II",
    year: 1976,
    link: "https://barnfinds.com/wp-content/uploads/2021/10/PXL_20210724_150335100_2.jpg",
    description:
      "El Mustang II Ghia de 1976 priorizaba comodidad y acabado, con detalles interiores más lujosos que otras versiones. Pertenecía a la generación compacta del Mustang II, creada tras la crisis del petróleo; la gama ofrecía motores de cuatro cilindros, V6 y V8.",
    likes: 182,
    comments: 10,
    liked: false,
    saved: false,
  },
  {
    title: "King Cobra",
    year: 1978,
    link: "https://en.wheelz.me/wp-content/uploads/2024/04/Ford-Mustang-II-King-Cobra-1978-4.webp",
    description:
      "El King Cobra fue la edición deportiva de despedida del Mustang II, ofrecida solo en 1978. Su gran gráfico de cobra en el cofre, spoiler y V8 302 lo hacen reconocible; fue el cierre de esta generación antes del rediseño Fox Body.",
    likes: 228,
    comments: 16,
    liked: false,
    saved: false,
  },
  {
    title: "SVO",
    year: 1986,
    link: "https://images.squarespace-cdn.com/content/v1/5a625406a9db094b68b99a98/1586081156579-ILMYNMB7FGC20HZG232J/1986-ford-mustang-svo-silver-metallic.jpg",
    description:
      "El SVO apostó por un cuatro cilindros turbo de 2.3 litros con intercooler, inyección electrónica y caja manual de cinco velocidades, en lugar de un V8. La suspensión y los frenos de disco en las cuatro ruedas reforzaban su enfoque de manejo.",
    likes: 241,
    comments: 19,
    liked: false,
    saved: false,
  },
  {
    title: "Fox Body",
    year: 1990,
    link: "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/12/1993-svt-mustang-cobra-r.jpg",
    description:
      "El LX 5.0 combinaba el V8 5.0 con inyección electrónica y una carrocería más discreta que la del GT. La caja manual de cinco velocidades era una opción popular entre quienes buscaban rendimiento sin los accesorios exteriores de la versión GT.",
    likes: 334,
    comments: 28,
    liked: false,
    saved: false,
  },
  {
    title: "SVT Cobra",
    year: 1993,
    link: "https://cdn.dealeraccelerate.com/planet/1/114/8299/1920x1440/2000-ford-mustang-svt-cobra-r.jpg",
    description:
      "El SVT Cobra de 1993 fue una edición de alto rendimiento preparada por el equipo Special Vehicle Team. Su V8 5.0 recibió culatas, admisión y calibración específicas para alcanzar 235 hp, junto con suspensión y frenos revisados; marcó el cierre de la generación Fox.",
    likes: 359,
    comments: 31,
    liked: false,
    saved: false,
  },
  {
    title: "Cobra R",
    year: 1995,
    link: "https://www.groupe-patrick-launay.fr/wp-content/uploads/2024/09/Pourquoi-cette-Ford-Mustang-SVT-Cobra-R-1995-merite-une.jpg",
    description:
      "El Cobra R de 1995 fue una versión de pista limitada a 250 unidades. Usaba un V8 5.8 de 351 pulgadas cúbicas y transmisión manual de cinco velocidades; varios elementos de confort se eliminaron para reducir peso y priorizar el circuito.",
    likes: 296,
    comments: 26,
    liked: false,
    saved: false,
  },
  {
    title: "Bullitt",
    year: 2008,
    link: "https://bringatrailer.com/wp-content/uploads/2020/09/2008_ford_mustang_bullitt_1602049249eb5790dd25612008-Ford-Mustang-Bullitt-132.jpg",
    description:
      "El Bullitt de 2008 rinde homenaje al Mustang conducido por Steve McQueen en la película Bullitt (1968). Parte del Mustang GT con V8 4.6 de tres válvulas, escape y calibración propios, y una apariencia sobria inspirada en el coche cinematográfico.",
    likes: 432,
    comments: 38,
    liked: false,
    saved: false,
  },
  {
    title: "Saleen S281",
    year: 2005,
    link: "https://images.mecum.com/image/upload/c_fill,f_auto,g_center,q_auto,w_1600,h_899/v1710755773/auctions/HA24/1117250/272811.jpg?",
    description:
      "Saleen tomó el Mustang GT de 2005 y lo convirtió en el S281 con mejoras propias de carrocería, suspensión y tren motriz. La gama incluyó versiones atmosféricas y sobrealimentadas; el equipamiento y la potencia exactos dependen del paquete.",
    likes: 254,
    comments: 20,
    liked: false,
    saved: false,
  },
  {
    title: "Roush Stage 3",
    year: 2010,
    link: "https://bringatrailer.com/wp-content/uploads/2024/02/2010_ford_mustang-gt-coupe_img_3880-65888.jpg",
    description:
      "El Stage 3 de Roush era una preparación sobre el Mustang GT 2010 con V8 4.6 sobrealimentado. Sumaba mejoras de suspensión, frenos, escape y carrocería; las cifras y componentes varían según la configuración y las opciones instaladas.",
    likes: 279,
    comments: 24,
    liked: false,
    saved: false,
  },
  {
    title: "Shelby GT500 Super Snake",
    year: 2014,
    link: "https://i.bstr.es/highmotor/2012/09/shelby-gt500-super-snake_05.jpg",
    description:
      "La Super Snake es una conversión de Shelby American basada en el GT500 2014, cuyo V8 5.8 ya era sobrealimentado. Los paquetes Shelby podían añadir potencia, frenos, suspensión y elementos aerodinámicos; las especificaciones cambian según el kit.",
    likes: 515,
    comments: 46,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang GT",
    year: 2018,
    link: "https://images.classic.com/vehicles/31dfd790168aa005409c47019604aff2.jpeg?auto=format&fit=clip&w=600",
    description:
      "El Mustang GT 2018 estrenó una evolución del V8 Coyote 5.0 con inyección directa e indirecta y 460 hp de fábrica. Podía combinarse con caja manual de seis velocidades o automática de diez, según el ejemplar.",
    likes: 352,
    comments: 30,
    liked: false,
    saved: false,
  },
  {
    title: "Mach-E",
    year: 2023,
    link: "https://www.hdcarwallpapers.com/download/ford_mustang_mach_e_gt_performance_edition_nite_pony_package_2023_5k_4-3840x2160.jpg",
    description:
      "El Mach-E GT Performance es un vehículo totalmente eléctrico con dos motores y tracción integral. Esta versión prioriza aceleración y respuesta, con ajustes de chasis específicos; no utiliza un motor de gasolina.",
    likes: 468,
    comments: 41,
    liked: false,
    saved: false,
  },
  {
    title: "Dark Horse",
    year: 2024,
    link: "https://cdn.motor1.com/images/mgl/JOBkxE/s1/2024-ford-mustang-dark-horse-review.jpg",
    description:
      "El Dark Horse introdujo una versión de alto rendimiento del V8 Coyote 5.0 con 500 hp. Incluye refrigeración y chasis afinados para conducción deportiva, y se ofrece con caja manual Tremec de seis velocidades o automática de diez.",
    likes: 624,
    comments: 54,
    liked: false,
    saved: false,
  },
  {
    title: "GTD",
    year: 2025,
    link: "https://cdn.hiconsumption.com/wp-content/uploads/2024/06/2025-Ford-Mustang-GTD-Performance-Pack-0-Hero.jpg",
    description:
      "El GTD es un Mustang de calle inspirado en competición: monta un V8 5.2 sobrealimentado, aerodinámica activa y transmisión de doble embrague montada atrás. Ford lo desarrolló con tecnología de su programa GT3; las cifras y el equipamiento pueden variar por paquete.",
    likes: 703,
    comments: 63,
    liked: false,
    saved: false,
  },
];

const apiCardIds = new Set();

function hasCardId(card) {
  return card?.id != null && String(card.id).trim() !== "";
}

function isApiCard(card) {
  return hasCardId(card) && apiCardIds.has(String(card.id));
}

async function loadCards() {
  try {
    const cards = await api.getCards();
    if (!Array.isArray(cards)) {
      throw new Error("La API devolvió una lista de tarjetas inválida.");
    }
    if (
      cards.some(
        (card) =>
          !card ||
          typeof card !== "object" ||
          Array.isArray(card) ||
          !hasCardId(card),
      )
    ) {
      throw new Error("La API devolvió una tarjeta sin ID.");
    }

    cards.forEach((card) => apiCardIds.add(String(card.id)));

    const existingIds = new Set(
      data.filter((card) => card.id != null).map((card) => String(card.id)),
    );
    const newCards = cards.filter((card) => {
      if (!hasCardId(card) || existingIds.has(String(card.id))) {
        return false;
      }

      existingIds.add(String(card.id));
      return true;
    });

    if (newCards.length > 0) {
      data.push(...newCards);
      renderCards();
    }
  } catch (error) {
    console.warn("No se pudieron cargar las tarjetas desde la API.", error);
    showToast("No se pudieron cargar las tarjetas desde la API.");
  }
}

// ======= ESTADO DE LA APLICACION =======
let searchTerm = "";
let sortOrder = "desc"; // "desc" = más reciente primero
let layoutMode = "cols-3";
let profileDirty = false; // evita salir si hay cambios sin guardar en el perfil
let cardDirty = false; // evita salir si hay cambios sin guardar en la tarjeta
let editingIndex = null; // índice de la tarjeta que se está editando
let isSavingCard = false;

// ======= FUNCIONES AUXILIARES =======
function extractYear(item) {
  if (item.year) return Number(item.year);
  const text = `${item.description || ""} ${item.title || ""}`;
  const m = text.match(/(19\d{2}|20\d{2})/);
  return m ? Number(m[0]) : 0;
}

function updateProfileStats() {
  const years = data.map(extractYear).filter((year) => year > 0);
  const totalLikes = data.reduce((total, item) => {
    const likes = Number(item.likes);
    return total + (Number.isFinite(likes) ? likes : 0);
  }, 0);

  if (profileModelsCount)
    profileModelsCount.textContent = data.length.toLocaleString("es-MX");
  if (profileLikesCount)
    profileLikesCount.textContent = totalLikes.toLocaleString("es-MX");
  if (profileYearRange) {
    profileYearRange.textContent = years.length
      ? `${Math.min(...years)}–${Math.max(...years)}`
      : "—";
  }
}

function getCardDescription(item) {
  const description = String(item.description || "");
  const year = extractYear(item);
  if (!year) return description;

  return description.replace(
    new RegExp(`^\\s*${year}\\b\\s*(?:[-–—:]\\s*)?`),
    "",
  );
}

function openCardDetails(item) {
  cardDetailImage.src = item.link || "./images/chasis.png";
  cardDetailImage.alt = item.title || "Mustang";
  cardDetailTitle.textContent = item.title || "";
  cardDetailYear.textContent = extractYear(item) || "";
  cardDetailDescription.textContent = getCardDescription(item);
  cardDetail.showModal();
}

// ======= RENDERIZADO DE TARJETAS =======
function renderCard(personaje) {
  if (personaje.id == null) {
    personaje.id = `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  const cardElement = new Card(personaje).generateCard();
  if (!cardElement) return null;

  cardElement.dataset.cardId = personaje.id;
  if (personaje.isNew) {
    cardElement.classList.add("is-new", "is-highlight");
    delete personaje.isNew;
    setTimeout(() => {
      cardElement.classList.remove("is-highlight");
    }, 1800);
  }
  const cardTitle = cardElement.querySelector(".card_title");
  const cardImage = cardElement.querySelector(".card_image");
  const cardDescription = cardElement.querySelector(".card_description");
  const cardYear = cardElement.querySelector(".card_year");
  const likeBtn = cardElement.querySelector(".like_btn");
  const commentBtn = cardElement.querySelector(".comment_btn");
  const saveBtn = cardElement.querySelector(".save_btn");
  const deleteBtn = cardElement.querySelector(".card_delete");

  const likeCountSpan = likeBtn.querySelector(".count");
  const commentCountSpan = commentBtn.querySelector(".count");

  cardTitle.textContent = personaje.title;
  cardImage.src = personaje.link;
  cardImage.alt = personaje.title;
  cardDescription.textContent = getCardDescription(personaje);
  if (cardYear)
    cardYear.textContent = personaje.year || extractYear(personaje) || "";

  cardElement.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    openCardDetails(personaje);
  });

  likeCountSpan.textContent = personaje.likes ?? 0;
  commentCountSpan.textContent = personaje.comments ?? 0;
  if (personaje.liked) likeBtn.classList.add("active");
  if (personaje.saved) saveBtn.classList.add("active");

  likeBtn.addEventListener("click", () => {
    personaje.liked = !personaje.liked;
    if (personaje.liked) {
      personaje.likes = (personaje.likes || 0) + 1;
      likeBtn.classList.add("active");
    } else {
      personaje.likes = Math.max(0, (personaje.likes || 1) - 1);
      likeBtn.classList.remove("active");
    }
    likeCountSpan.textContent = personaje.likes;
    updateProfileStats();
  });

  commentBtn.addEventListener("click", () => {
    console.log("comentarios clickeado para:", personaje.title);
  });

  saveBtn.addEventListener("click", () => {
    personaje.saved = !personaje.saved;
    if (personaje.saved) saveBtn.classList.add("active");
    else saveBtn.classList.remove("active");
  });

  deleteBtn.addEventListener("click", async () => {
    const confirmed = await showAppDialog(
      "¿Estás seguro de que quieres eliminar esta tarjeta?",
      { confirm: true },
    );
    if (!confirmed) return;

    deleteBtn.disabled = true;
    if (isApiCard(personaje)) {
      try {
        await api.deleteCard(personaje.id);
        apiCardIds.delete(String(personaje.id));
      } catch (error) {
        console.warn("No se pudo eliminar la tarjeta en la API.", error);
        await showAppDialog(
          "No se pudo eliminar la tarjeta. Intenta de nuevo.",
        );
        deleteBtn.disabled = false;
        return;
      }
    }

    const idx = data.indexOf(personaje);
    if (idx >= 0) data.splice(idx, 1);
    renderCards();
    await showAppDialog("Tarjeta eliminada correctamente.");
  });

  const editBtn = cardElement.querySelector(".card_edit");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      const idx = data.indexOf(personaje);
      if (idx < 0) return;
      editingIndex = idx;

      if (cardTitleInput) cardTitleInput.value = personaje.title || "";
      if (cardDescriptionInput)
        cardDescriptionInput.value = getCardDescription(personaje);
      if (cardImageInput) cardImageInput.value = personaje.link || "";
      if (cardYearInput) cardYearInput.value = personaje.year || "";

      if (previewCardTitle)
        previewCardTitle.textContent = personaje.title || "Titulo";
      if (previewCardDesc)
        previewCardDesc.textContent =
          getCardDescription(personaje) || "Descripcion";
      if (previewCardImage)
        previewCardImage.src = personaje.link || "./images/chasis.png";
      if (previewCardYear)
        previewCardYear.textContent = personaje.year || "Año";
      if (previewCardLikes)
        previewCardLikes.textContent = personaje.likes ?? 0;
      if (previewCardComments)
        previewCardComments.textContent = personaje.comments ?? 0;
      previewCardLikeButton?.classList.toggle(
        "active",
        Boolean(personaje.liked),
      );
      previewCardSaveButton?.classList.toggle(
        "active",
        Boolean(personaje.saved),
      );

      cardFormValidator.reset();
      popupCard.classList.add("popup_open");
    });
  }

  return cardElement;
}

const cardSection = new Section(
  {
    items: data,
    renderer: (item) => renderCard(item),
  },
  ".card_container",
);

function renderCards() {
  const s = (searchTerm || "").toLowerCase();
  const filtered = data.filter((car) => {
    if (!s) return true;
    return (
      (car.title && car.title.toLowerCase().includes(s)) ||
      (car.description && car.description.toLowerCase().includes(s))
    );
  });

  filtered.sort((a, b) => {
    const ay = extractYear(a);
    const by = extractYear(b);
    return sortOrder === "desc" ? by - ay : ay - by;
  });

  container.className = `card_container ${layoutMode}`;
  cardSection.renderItems(filtered);
  updateProfileStats();
}

// ======= CARGA INICIAL =======
renderCards();
loadCards();

cardDetailClose.addEventListener("click", () => cardDetail.close());
cardDetail.addEventListener("click", (event) => {
  if (event.target === cardDetail) cardDetail.close();
});

// ======= BOTONES DE APERTURA Y CIERRE =======
userInfoEdit.addEventListener("click", () => {
  const currentProfileImage = document.querySelector(".top_image");
  if (profileNameInput)
    profileNameInput.value = userInfoName?.textContent || "";
  if (profileDescriptionInput)
    profileDescriptionInput.value = userInfoDescription?.textContent || "";
  if (profileImageInput)
    profileImageInput.value = currentProfileImage?.src || "";
  if (previewProfileName)
    previewProfileName.textContent = userInfoName?.textContent || "Nombre";
  if (previewProfileDescription)
    previewProfileDescription.textContent =
      userInfoDescription?.textContent || "Descripcion";
  if (previewProfileImage && currentProfileImage)
    previewProfileImage.src = currentProfileImage.src;
  profileFormValidator.reset();
  popupController.open();
});

cardInfoEdit.addEventListener("click", () => {
  editingIndex = null;
  if (cardTitleInput) cardTitleInput.value = "";
  if (cardDescriptionInput) cardDescriptionInput.value = "";
  if (cardImageInput) cardImageInput.value = "";
  if (cardYearInput) cardYearInput.value = "";
  if (previewCardTitle) previewCardTitle.textContent = "Titulo";
  if (previewCardDesc) previewCardDesc.textContent = "Descripcion";
  if (previewCardImage) previewCardImage.src = "./images/chasis.png";
  if (previewCardYear) previewCardYear.textContent = "Año";
  if (previewCardLikes) previewCardLikes.textContent = "0";
  if (previewCardComments) previewCardComments.textContent = "0";
  previewCardLikeButton?.classList.remove("active");
  previewCardSaveButton?.classList.remove("active");
  cardFormValidator.reset();
  popupCard.classList.toggle("popup_open");
  console.log("ola");
});

popupCloseCard.addEventListener("click", () => {
  popupCard.classList.toggle("popup_open");
  console.log("boton de cerrar tarjeta");
});

// ======= PREVIEW DEL PERFIL =======
if (formProfile) {
  if (profileNameInput)
    profileNameInput.addEventListener("input", (e) => {
      if (previewProfileName)
        previewProfileName.textContent = e.target.value || "Nombre";
      profileDirty = true;
    });
  if (profileDescriptionInput)
    profileDescriptionInput.addEventListener("input", (e) => {
      if (previewProfileDescription)
        previewProfileDescription.textContent = e.target.value || "Descripcion";
      profileDirty = true;
    });
  if (profileImageInput)
    profileImageInput.addEventListener("input", (e) => {
      if (previewProfileImage)
        previewProfileImage.src =
          e.target.value || "./images/profile_image.png";
      profileDirty = true;
    });

  formProfile.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!profileFormValidator.validate()) return;

    if (profileNameInput && userInfoName)
      userInfoName.textContent =
        profileNameInput.value || userInfoName.textContent;
    if (profileDescriptionInput && userInfoDescription)
      userInfoDescription.textContent =
        profileDescriptionInput.value || userInfoDescription.textContent;
    if (profileImageInput && document.querySelector(".top_image"))
      document.querySelector(".top_image").src =
        profileImageInput.value || document.querySelector(".top_image").src;
    popupController.close();
    // saved -> clear dirty flag
    profileDirty = false;
    if (formButtonUser) {
      formButtonUser.classList.add("active");
      setTimeout(() => formButtonUser.classList.remove("active"), 500);
    }
  });
}

// ======= PREVIEW DE LA TARJETA =======
if (formChar) {
  if (cardTitleInput)
    cardTitleInput.addEventListener("input", (e) => {
      if (previewCardTitle)
        previewCardTitle.textContent = e.target.value || "Titulo";
      cardDirty = true;
    });
  if (cardDescriptionInput)
    cardDescriptionInput.addEventListener("input", (e) => {
      if (previewCardDesc)
        previewCardDesc.textContent = e.target.value || "Descripcion";
      cardDirty = true;
    });
  if (cardImageInput)
    cardImageInput.addEventListener("input", (e) => {
      if (previewCardImage)
        previewCardImage.src = e.target.value || "./images/chasis.png";
      cardDirty = true;
    });
  if (cardYearInput)
    cardYearInput.addEventListener("input", (e) => {
      if (previewCardYear)
        previewCardYear.textContent = e.target.value || "Año";
      cardDirty = true;
    });

  formChar.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSavingCard) return;
    if (!cardFormValidator.validate()) {
      await showAppDialog(
        "Los datos ingresados son incorrectos. Verifica que estén bien.",
      );
      return;
    }

    isSavingCard = true;
    if (formButtonCard) formButtonCard.disabled = true;

    const newValues = {
      title: cardTitleInput?.value || "Sin titulo",
      link: cardImageInput?.value || "./images/chasis.png",
      description: cardDescriptionInput?.value || "",
      year: cardYearInput?.value ? Number(cardYearInput.value) : undefined,
    };

    const isEditing =
      editingIndex !== null && editingIndex >= 0 && editingIndex < data.length;

    try {
      if (isEditing) {
        const currentItem = data[editingIndex];
        const updatedCard = { ...currentItem, ...newValues };
        if (updatedCard.id == null) {
          updatedCard.id = `card-${Date.now()}-${Math.random()
            .toString(16)
            .slice(2)}`;
        }

        if (isApiCard(currentItem)) {
          await api.updateCard(currentItem.id, updatedCard);
        }

        data[editingIndex] = updatedCard;
        pendingScrollId = String(updatedCard.id);
        showToast("Tarjeta actualizada");
      } else {
        const savedCard = await api.createCards(newValues);
        if (!hasCardId(savedCard)) {
          throw new Error("La API no devolvió el ID de la tarjeta creada.");
        }

        const createdCard = {
          ...newValues,
          ...savedCard,
          id: String(savedCard.id),
          isNew: true,
        };
        apiCardIds.add(createdCard.id);
        data.push(createdCard);
        pendingScrollId = createdCard.id;
        showToast("Tarjeta agregada");
      }
    } catch (error) {
      const action = isEditing ? "actualizar" : "guardar";
      console.warn(`No se pudo ${action} la tarjeta en la API.`, error);
      showToast(`No se pudo ${action} la tarjeta. Intenta de nuevo.`);
      isSavingCard = false;
      if (formButtonCard) formButtonCard.disabled = false;
      return;
    }

    isSavingCard = false;
    if (formButtonCard) formButtonCard.disabled = false;
    renderCards();
    popupCard.classList.remove("popup_open");

    const targetCard = container.querySelector(
      `.card[data-card-id="${pendingScrollId}"]`,
    );
    if (targetCard) {
      requestAnimationFrame(() => {
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }

    if (formButtonCard) {
      formButtonCard.classList.add("active");
      setTimeout(() => formButtonCard.classList.remove("active"), 500);
    }
    cardDirty = false;
    editingIndex = null;
  });
}

// ======= BUSQUEDA =======
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderCards();
  });
}

// ======= LAYOUT =======
if (layoutSelect) {
  layoutSelect.addEventListener("change", (e) => {
    layoutMode = e.target.value || "cols-3";
    renderCards();
  });
}

// ======= ORDENAMIENTO =======
if (sortToggle) {
  // initialize active label based on current toggle state
  if (sortLabelOld && sortLabelNew) {
    if (sortToggle.checked) {
      sortLabelNew.classList.add("active");
      sortLabelOld.classList.remove("active");
    } else {
      sortLabelOld.classList.add("active");
      sortLabelNew.classList.remove("active");
    }
  }
  sortToggle.addEventListener("change", () => {
    sortOrder = sortToggle.checked ? "desc" : "asc";
    if (sortLabelOld && sortLabelNew) {
      if (sortToggle.checked) {
        sortLabelNew.classList.add("active");
        sortLabelOld.classList.remove("active");
      } else {
        sortLabelOld.classList.add("active");
        sortLabelNew.classList.remove("active");
      }
    }
    renderCards();
  });
}

// ======= AVISO AL SALIR CON CAMBIOS SIN GUARDAR =======
window.addEventListener("beforeunload", (e) => {
  if (profileDirty || cardDirty) {
    // Standard message is ignored by most browsers, but setting returnValue shows the prompt
    e.preventDefault();
    e.returnValue = "Tienes cambios sin guardar en los formularios.";
    return "Tienes cambios sin guardar en los formularios.";
  }
});
