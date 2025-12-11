// page.js

// ----------------------------- Helpers & State -----------------------------
const safeGet = (id) => document.getElementById(id) || null;
const createEl = (tag, attrs = {}, html = "") => {
  const el = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
  if (html) el.innerHTML = html;
  return el;
};

// SweetAlert2 wrapper with Animate.css classes and safe fallback to alert()
function showAlert(message) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      title: message,
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `,
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `,
      },
    });
  } else {
    window.alert(message);
  }
}

let favourites = [];
let showingFavourites = false;
let hasNotification = false;

const popularDefaultLimit = 4;
const popularFullLimit = 8;
const recommendedDefaultLimit = 8;
const recommendedFullLimit = 12;
let popularExpanded = false;
let recommendedExpanded = false;

// Helper to build placeholder image URL for a car name (you can replace these with your URLs)
const placeholderImageFor = (name) =>
  `https://via.placeholder.com/800x480?text=${encodeURIComponent(name)}`;

// ----------------------------- Car data (images added) -----------------------------
const cars = [
  {
    id: 1,
    name: "Koenigsegg",
    category: "Sport",
    fuel: "90L",
    gear: "Manual",
    people: 2,
    price: 99,
    section: "popular",
    image: "car-2.png",
  },
  {
    id: 2,
    name: "Nissan GT-R",
    category: "Sport",
    fuel: "80L",
    gear: "Manual",
    people: 2,
    price: 80,
    section: "popular",
    image: "car-1.png",
  },
  {
    id: 3,
    name: "Rolls-Royce",
    category: "Sedan",
    fuel: "70L",
    gear: "Manual",
    people: 4,
    price: 96,
    section: "popular",
    image: "car-4.png",
  },
  {
    id: 4,
    name: "Nissan GT-R 2",
    category: "Sport",
    fuel: "80L",
    gear: "Manual",
    people: 2,
    price: 80,
    section: "popular",
    image: "car-5.png",
  },
  {
    id: 5,
    name: "Lamborghini Urus",
    category: "SUV",
    fuel: "100L",
    gear: "Automatic",
    people: 4,
    price: 120,
    section: "popular",
    image: "car-6.png",
  },
  {
    id: 6,
    name: "Porsche 911",
    category: "Sport",
    fuel: "90L",
    gear: "Automatic",
    people: 2,
    price: 110,
    section: "popular",
    image: "car-7.png",
  },
  {
    id: 7,
    name: "BMW 7 Series",
    category: "Sedan",
    fuel: "85L",
    gear: "Automatic",
    people: 5,
    price: 105,
    section: "popular",
    image: "car-8.png",
  },
  {
    id: 8,
    name: "Audi Q7",
    category: "SUV",
    fuel: "95L",
    gear: "Automatic",
    people: 6,
    price: 115,
    section: "popular",
    image: "car-10.png",
  },

  {
    id: 9,
    name: "All New Rush",
    category: "SUV",
    fuel: "70L",
    gear: "Manual",
    people: 2,
    price: 72,
    section: "recommended",
    image: "car-5.png",
  },
  {
    id: 10,
    name: "CR-V",
    category: "SUV",
    fuel: "80L",
    gear: "Manual",
    people: 6,
    price: 80,
    section: "recommended",
    image: "car-11.png",
  },
  {
    id: 11,
    name: "All New Terios",
    category: "SUV",
    fuel: "90L",
    gear: "Manual",
    people: 6,
    price: 74,
    section: "recommended",
    image: "car-12.png",
  },
  {
    id: 12,
    name: "CR-V 2",
    category: "SUV",
    fuel: "80L",
    gear: "Manual",
    people: 6,
    price: 80,
    section: "recommended",
    image: "car-2.png",
  },
  {
    id: 13,
    name: "MG ZX Exclusive",
    category: "Hatchback",
    fuel: "70L",
    gear: "Manual",
    people: 4,
    price: 76,
    section: "recommended",
    image: "car-9.png",
  },
  {
    id: 14,
    name: "New MG ZS",
    category: "SUV",
    fuel: "80L",
    gear: "Manual",
    people: 6,
    price: 80,
    section: "recommended",
    image: "car-2.png",
  },
  {
    id: 15,
    name: "MG ZX Excite",
    category: "Hatchback",
    fuel: "90L",
    gear: "Manual",
    people: 4,
    price: 74,
    section: "recommended",
    image: "car-3.png",
  },
  {
    id: 16,
    name: "New MG ZS 2",
    category: "SUV",
    fuel: "80L",
    gear: "Manual",
    people: 6,
    price: 80,
    section: "recommended",
    image: "car-4.png",
  },
  {
    id: 17,
    name: "Toyota Prado",
    category: "SUV",
    fuel: "95L",
    gear: "Automatic",
    people: 7,
    price: 100,
    section: "recommended",
    image: "car-5.png",
  },
  {
    id: 18,
    name: "Mercedes G-Wagon",
    category: "SUV",
    fuel: "100L",
    gear: "Automatic",
    people: 5,
    price: 150,
    section: "recommended",
    image: "car-6.png",
  },
  {
    id: 19,
    name: "Hyundai Tucson",
    category: "SUV",
    fuel: "85L",
    gear: "Automatic",
    people: 5,
    price: 95,
    section: "recommended",
    image: "car-7.png",
  },
  {
    id: 20,
    name: "Ford Explorer",
    category: "SUV",
    fuel: "100L",
    gear: "Automatic",
    people: 7,
    price: 120,
    section: "recommended",
    image: "car-8.png",
  },
];

// ----------------------------- UI elements (safe) -----------------------------
// Header area: try to attach to header if present
const headerEl = document.querySelector("header") || document.body;

// fav header button (may already exist in HTML)
let favHeaderBtn = safeGet("favHeaderBtn");

// notification button: create if missing (so script never crashes)
let notificationBtn = safeGet("notificationBtn");
if (!notificationBtn) {
  notificationBtn = createEl(
    "button",
    {
      id: "notificationBtn",
      class: "ml-4 text-gray-500",
      title: "Notifications",
    },
    `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118.6 14.6V11a6 6 0 10-12 0v3.6c0 .538-.214 1.055-.595 1.395L4 17h5m6 0v1a3 3 0 11-6 0v-1" />
    </svg>`
  );
  headerEl.appendChild(notificationBtn);
}

// back button: create if missing and insert above popularCars section
let backBtn = safeGet("backBtn");
if (!backBtn) {
  backBtn = createEl(
    "button",
    {
      id: "backBtn",
      class: "hidden bg-gray-600 text-white px-4 py-2 rounded mb-4",
    },
    "⬅ Back"
  );
  const popularSection = safeGet("popularCars")
    ? safeGet("popularCars").closest("section")
    : null;
  if (popularSection && popularSection.parentNode)
    popularSection.parentNode.insertBefore(backBtn, popularSection);
  else document.body.insertBefore(backBtn, document.body.firstChild);
}

// bannerContainer, banner buttons, selects — defensive references
const bannerContainer = safeGet("bannerContainer");
let bannerPopularBtn = safeGet("bannerPopularBtn");
let bannerRecommendedBtn = safeGet("bannerRecommendedBtn");

// pickup/drop selects and swap button
let pickupSelect = safeGet("pickupSelect");
let dropoffSelect = safeGet("dropoffSelect");
let swapBtn = safeGet("swapBtn");

// viewAll/showMore/filter controls
const viewAllBtn = safeGet("viewAllBtn");
const showMoreBtn = safeGet("showMoreBtn");
const filterBtn = safeGet("filterBtn");
const filterMenu = safeGet("filterMenu");

// search input
const searchInput = safeGet("searchInput");

// ----------------------------- Notification behavior -----------------------------
notificationBtn.addEventListener("click", () => {
  if (hasNotification) {
    showAlert("Your car has been rented");
    hasNotification = false;
    notificationBtn.classList.remove("text-red-500");
  } else {
    showAlert("No notifications");
  }
});

// ----------------------------- Back button behavior -----------------------------
const showBackBtn = () => backBtn && backBtn.classList.remove("hidden");
const hideBackBtn = () => backBtn && backBtn.classList.add("hidden");

if (backBtn) {
  backBtn.addEventListener("click", () => {
    // reset UI state
    popularExpanded = false;
    recommendedExpanded = false;
    showingFavourites = false;
    // show banners
    if (bannerContainer) bannerContainer.classList.remove("hidden");
    // restore defaults
    renderAll();
    hideBackBtn();
    if (viewAllBtn) viewAllBtn.style.display = "";
    if (showMoreBtn) showMoreBtn.style.display = "";
    if (favHeaderBtn) favHeaderBtn.classList.remove("text-red-500");
  });
}

// ----------------------------- Favourite header toggle -----------------------------
if (favHeaderBtn) {
  favHeaderBtn.addEventListener("click", () => {
    showingFavourites = !showingFavourites;
    if (showingFavourites) {
      if (bannerContainer) bannerContainer.classList.add("hidden");
      favHeaderBtn.classList.add("text-red-500");
      renderAll(true);
      showBackBtn();
    } else {
      favHeaderBtn.classList.remove("text-red-500");
      if (bannerContainer) bannerContainer.classList.remove("hidden");
      renderAll(false);
      hideBackBtn();
    }
  });
}

// ----------------------------- Render helpers & heart SVG -----------------------------
const heartSVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-5 h-5"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

function renderAll(favOnly = false) {
  if (favOnly || showingFavourites) {
    renderCars("popular", popularFullLimit, true);
    renderCars("recommended", recommendedFullLimit, true);
    if (viewAllBtn) viewAllBtn.style.display = "none";
    if (showMoreBtn) showMoreBtn.style.display = "none";
  } else {
    renderCars(
      "popular",
      popularExpanded ? popularFullLimit : popularDefaultLimit
    );
    renderCars(
      "recommended",
      recommendedExpanded ? recommendedFullLimit : recommendedDefaultLimit
    );
    if (viewAllBtn && !popularExpanded) viewAllBtn.style.display = "";
    if (showMoreBtn && !recommendedExpanded) showMoreBtn.style.display = "";
  }
}

function makeCardElement(car) {
  const isFav = favourites.includes(car.id);
  const card = createEl("div", {
    class:
      "bg-white rounded-2xl shadow-md p-0 overflow-hidden relative cursor-pointer",
  });

  const imgSrc = car.image || placeholderImageFor(car.name);

  card.innerHTML = `
    <img src="${imgSrc}" alt="${car.name}" class="w-full h-40 object-cover">
    <div class="p-4">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-lg font-semibold">${car.name}</h3>
          <p class="text-sm text-gray-500">${car.category}</p>
        </div>
        <button class="fav-btn ${
          isFav ? "text-red-500" : "text-gray-300"
        }" title="Toggle favourite">${heartSVG}</button>
      </div>

      <div class="flex justify-between mt-3 text-sm text-gray-600">
        <span>${car.fuel}</span>
        <span>${car.gear}</span>
        <span>${car.people} People</span>
      </div>

      <div class="flex justify-between items-center mt-4">
        <p class="text-lg font-bold">$${car.price}/day</p>
        <button class="rentBtn bg-blue-600 text-white px-3 py-1 rounded-lg">Rent Now</button>
      </div>
    </div>
  `;

  const favBtn = card.querySelector(".fav-btn");
  favBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (favourites.includes(car.id))
      favourites = favourites.filter((id) => id !== car.id);
    else favourites.push(car.id);
    if (showingFavourites) renderAll(true);
    else renderAll(false);
  });

  const rentBtn = card.querySelector(".rentBtn");
  rentBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    hasNotification = true;
    notificationBtn.classList.add("text-red-500");
    showAlert("Your car has been rented");
  });

  card.addEventListener("click", (e) => {
    if (e.target.closest(".fav-btn") || e.target.closest(".rentBtn")) return;
    openModal(car);
  });

  return card;
}

function renderCars(section, limit, favOnly = false) {
  const container = safeGet(section + "Cars");
  if (!container) return;
  container.innerHTML = "";

  let list = cars.filter((c) => c.section === section);
  if (favOnly) list = list.filter((c) => favourites.includes(c.id));
  list = list.slice(0, limit);

  if (favOnly && list.length === 0) {
    const p = createEl(
      "p",
      { class: "col-span-full text-center text-gray-500 py-6" },
      "No favourites yet."
    );
    container.appendChild(p);
    return;
  }

  list.forEach((car) => {
    const card = makeCardElement(car);
    container.appendChild(card);
  });
}

// ----------------------------- Modal (shows image) -----------------------------
function openModal(car) {
  const overlay = createEl("div", {
    class:
      "fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50",
  });
  const imgSrc = car.image || placeholderImageFor(car.name);
  overlay.innerHTML = `
    <div class="bg-white rounded-2xl p-6 w-11/12 max-w-md relative">
      <button class="modal-close absolute top-3 right-3 text-gray-500 hover:text-gray-800">&times;</button>
      <img src="${imgSrc}" alt="${car.name}" class="w-full h-48 object-cover rounded-xl mb-4">
      <h3 class="text-2xl font-bold mb-2">${car.name}</h3>
      <p class="text-sm text-gray-600 mb-2">Category: ${car.category}</p>
      <p class="text-sm text-gray-600 mb-2">Fuel: ${car.fuel}</p>
      <p class="text-sm text-gray-600 mb-2">Gear: ${car.gear}</p>
      <p class="text-sm text-gray-600 mb-4">Capacity: ${car.people} People</p>
      <div class="flex items-center justify-between">
        <div class="text-lg font-bold">$${car.price}/day</div>
        <button class="rentNowModal bg-blue-600 text-white px-4 py-2 rounded">Rent Now</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const closeBtn = overlay.querySelector(".modal-close");
  if (closeBtn) closeBtn.addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });

  const rentNowModal = overlay.querySelector(".rentNowModal");
  if (rentNowModal) {
    rentNowModal.addEventListener("click", () => {
      hasNotification = true;
      notificationBtn.classList.add("text-red-500");
      showAlert("Your car has been rented");
      overlay.remove();
    });
  }
}

// ----------------------------- Search (input + Enter) & results -----------------------------
function performSearch(query) {
  const q = String(query || "")
    .trim()
    .toLowerCase();
  if (!q) {
    if (bannerContainer) bannerContainer.classList.remove("hidden");
    popularExpanded = false;
    recommendedExpanded = false;
    renderAll();
    hideBackBtn();
    return;
  }
  if (bannerContainer) bannerContainer.classList.add("hidden");

  const results = cars.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.fuel.toLowerCase().includes(q) ||
      c.gear.toLowerCase().includes(q) ||
      String(c.people).includes(q) ||
      String(c.price).includes(q)
  );

  renderSearchResults(results);
  showBackBtn();
}

function renderSearchResults(results) {
  const popContainer = safeGet("popularCars");
  const recContainer = safeGet("recommendedCars");
  if (popContainer) popContainer.innerHTML = "";
  if (recContainer) recContainer.innerHTML = "";

  results.forEach((car) => {
    const card = makeCardElement(car);
    if (car.section === "popular" && popContainer)
      popContainer.appendChild(card);
    if (car.section === "recommended" && recContainer)
      recContainer.appendChild(card);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => performSearch(e.target.value));
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch(e.target.value);
    }
  });
}

// ----------------------------- Filter (floating + robust) -----------------------------
if (filterBtn && filterMenu) {
  // Remember original parent to restore later
  const _originalFilterParent = filterMenu.parentNode;
  const _originalNextSibling = filterMenu.nextSibling;

  // Safety defaults
  if (!filterMenu.style.position) filterMenu.style.position = "absolute";
  if (!filterMenu.style.zIndex) filterMenu.style.zIndex = "50";

  // Show menu as fixed element appended to body and positioned near the button
  function showFloatingFilterMenu() {
    if (filterMenu.parentNode !== document.body) {
      document.body.appendChild(filterMenu);
    }
    // Make visible first to compute sizes
    filterMenu.classList.remove("hidden");
    filterMenu.style.position = "fixed";
    filterMenu.style.zIndex = "2147483647";
    filterMenu.style.minWidth = filterMenu.style.minWidth || "180px";

    // Reset placement temporarily to calculate actual size
    filterMenu.style.left = "0px";
    filterMenu.style.top = "0px";

    const btnRect = filterBtn.getBoundingClientRect();
    const menuRect = filterMenu.getBoundingClientRect();

    let left = Math.round(btnRect.right - menuRect.width);
    let top = Math.round(btnRect.bottom + 8); // 8px gap

    // Keep on-screen horizontally
    if (left + menuRect.width > window.innerWidth - 8) {
      left = Math.max(8, window.innerWidth - menuRect.width - 8);
    }
    if (left < 8) left = 8;

    // If off bottom, try above
    if (top + menuRect.height > window.innerHeight - 8) {
      top = Math.round(btnRect.top - menuRect.height - 8);
    }
    if (top < 8) top = 8;

    filterMenu.style.left = `${left}px`;
    filterMenu.style.top = `${top}px`;

    // optional animate
    filterMenu.classList.add("animate__animated", "animate__fadeIn");
  }

  function hideFloatingFilterMenu() {
    filterMenu.classList.add("hidden");
    filterMenu.classList.remove("animate__fadeIn");
    // restore to original parent to keep DOM tidy
    if (
      _originalFilterParent &&
      filterMenu.parentNode !== _originalFilterParent
    ) {
      if (_originalNextSibling)
        _originalFilterParent.insertBefore(filterMenu, _originalNextSibling);
      else _originalFilterParent.appendChild(filterMenu);
      filterMenu.style.position = "absolute";
      filterMenu.style.zIndex = "50";
      filterMenu.style.left = "";
      filterMenu.style.top = "";
    }
  }

  // Toggle on button click
  filterBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (!filterMenu) return;
    if (filterMenu.classList.contains("hidden")) showFloatingFilterMenu();
    else hideFloatingFilterMenu();
  });

  // Reposition on scroll/resize while open
  window.addEventListener("resize", () => {
    if (!filterMenu || filterMenu.classList.contains("hidden")) return;
    showFloatingFilterMenu();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (!filterMenu || filterMenu.classList.contains("hidden")) return;
      showFloatingFilterMenu();
    },
    { passive: true }
  );

  // Close when clicking outside (works even when menu attached to body)
  document.addEventListener("click", (e) => {
    if (!filterMenu || filterMenu.classList.contains("hidden")) return;
    const target = e.target;
    if (!filterMenu.contains(target) && !filterBtn.contains(target)) {
      hideFloatingFilterMenu();
    }
  });

  // --- Build and attach option listeners (robust) ---
  // select all likely option elements inside the menu (buttons, data-filter elements, or .filterOption)
  let filterOptions = Array.from(
    filterMenu.querySelectorAll(
      "button[data-filter], [data-filter], .filterOption, button.filterOption"
    )
  );

  // Fallback to searching globally if none found inside menu (defensive)
  if (filterOptions.length === 0) {
    filterOptions = Array.from(
      document.querySelectorAll(
        ".filterOption, button[data-filter], [data-filter]"
      )
    );
  }

  // Attach listeners (use currentTarget; read value from dataset/attribute/text)
  filterOptions.forEach((opt) => {
    // avoid double-binding in case this block runs more than once
    if (opt.__filterListenerAttached) return;
    opt.__filterListenerAttached = true;

    opt.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const el = e.currentTarget;

      // read from dataset, attribute, or visible text
      const ds =
        el.dataset && el.dataset.filter
          ? String(el.dataset.filter || "").trim()
          : "";
      const attr =
        !ds && el.getAttribute
          ? String(el.getAttribute("data-filter") || "").trim()
          : ds;
      const txt =
        !ds && !attr && el.textContent
          ? String(el.textContent || "").trim()
          : "";
      const raw = ds || attr || txt || "";
      const filterVal = raw.toLowerCase();

      if (!filterVal) {
        // no value found, just hide menu and return
        hideFloatingFilterMenu();
        return;
      }

      // Hide banners and show back button
      if (bannerContainer) bannerContainer.classList.add("hidden");
      showBackBtn();

      // Perform filtering (match category, name, fuel, gear)
      const results = cars.filter((c) =>
        [c.category, c.name, c.fuel, c.gear].some((f) =>
          String(f || "")
            .toLowerCase()
            .includes(filterVal)
        )
      );

      renderSearchResults(results);

      // hide the floating menu
      hideFloatingFilterMenu();

      // reset expand flags so Back returns to default
      popularExpanded = false;
      recommendedExpanded = false;
    });
  });
}

// ----------------------------- View All / Show More -----------------------------
if (viewAllBtn) {
  viewAllBtn.addEventListener("click", () => {
    popularExpanded = true;
    renderAll();
    if (viewAllBtn) viewAllBtn.style.display = "none";
  });
}
if (showMoreBtn) {
  showMoreBtn.addEventListener("click", () => {
    recommendedExpanded = true;
    renderAll();
    if (showMoreBtn) showMoreBtn.style.display = "none";
  });
}

// ----------------------------- Banner CTAs -----------------------------
if (!bannerPopularBtn && bannerContainer) {
  const btns = Array.from(bannerContainer.querySelectorAll("button"));
  if (btns[0]) bannerPopularBtn = btns[0];
  if (btns[1]) bannerRecommendedBtn = btns[1];
}
if (bannerPopularBtn) {
  bannerPopularBtn.addEventListener("click", () => {
    if (bannerContainer) bannerContainer.classList.add("hidden");
    renderCars("popular", popularFullLimit);
    const rec = safeGet("recommendedCars");
    if (rec) rec.innerHTML = "";
    showBackBtn();
  });
}
if (bannerRecommendedBtn) {
  bannerRecommendedBtn.addEventListener("click", () => {
    if (bannerContainer) bannerContainer.classList.add("hidden");
    renderCars("recommended", recommendedFullLimit);
    const pop = safeGet("popularCars");
    if (pop) pop.innerHTML = "";
    showBackBtn();
  });
}

// ----------------------------- Swap selects (36 states) -----------------------------
const states = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
  "FCT",
];

if (!pickupSelect || !dropoffSelect) {
  const selects = Array.from(document.querySelectorAll("select"));
  if (!pickupSelect && selects[0]) pickupSelect = selects[0];
  if (!dropoffSelect && selects[1]) dropoffSelect = selects[1];
  if (pickupSelect && !pickupSelect.id) pickupSelect.id = "pickupSelect";
  if (dropoffSelect && !dropoffSelect.id) dropoffSelect.id = "dropoffSelect";
}

function ensurePlaceholder(selectEl, placeholderText) {
  if (!selectEl) return;
  const first = selectEl.querySelector("option");
  if (!first || first.value !== "") {
    const ph = createEl("option", {});
    ph.value = "";
    ph.disabled = true;
    ph.selected = true;
    ph.hidden = true;
    ph.textContent = placeholderText;
    selectEl.insertBefore(ph, selectEl.firstChild);
  }
}
function populateSelectOnce(selectEl) {
  if (!selectEl) return;
  if (selectEl.dataset.populated === "true") return;
  states.forEach((s) => {
    const o = createEl("option", {});
    o.value = s;
    o.textContent = s;
    selectEl.appendChild(o);
  });
  selectEl.dataset.populated = "true";
}
if (pickupSelect) {
  ensurePlaceholder(pickupSelect, "Select Pickup");
  pickupSelect.addEventListener(
    "focus",
    () => populateSelectOnce(pickupSelect),
    { once: true }
  );
  pickupSelect.addEventListener(
    "click",
    () => populateSelectOnce(pickupSelect),
    { once: true }
  );
}
if (dropoffSelect) {
  ensurePlaceholder(dropoffSelect, "Select Drop-off");
  dropoffSelect.addEventListener(
    "focus",
    () => populateSelectOnce(dropoffSelect),
    { once: true }
  );
  dropoffSelect.addEventListener(
    "click",
    () => populateSelectOnce(dropoffSelect),
    { once: true }
  );
}

if (!swapBtn && pickupSelect && dropoffSelect) {
  swapBtn = createEl(
    "button",
    {
      id: "swapBtn",
      class:
        "p-2 rounded-full text-gray-500 hover:text-blue-600 transition-transform duration-300",
      title: "Swap locations",
    },
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" class="w-6 h-6">
       <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h13M4 7l3-3m-3 3l3 3M20 17H7m13 0l-3-3m3 3l-3 3" />
     </svg>`
  );
  pickupSelect.parentNode.insertBefore(swapBtn, dropoffSelect);
}

if (swapBtn && pickupSelect && dropoffSelect) {
  swapBtn.addEventListener("click", () => {
    populateSelectOnce(pickupSelect);
    populateSelectOnce(dropoffSelect);
    const tmp = pickupSelect.value;
    pickupSelect.value = dropoffSelect.value;
    dropoffSelect.value = tmp;
    swapBtn.classList.add("rotate-180");
    setTimeout(() => swapBtn.classList.remove("rotate-180"), 300);
  });
}

// ----------------------------- Initial render -----------------------------
renderAll();
