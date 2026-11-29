/* TUKLAS BATANGAS - script.js */

document.addEventListener("DOMContentLoaded", () => {
  const destinations = [
    {
      id: 1,
      name: "Taal Heritage Town",
      municipality: "Taal",
      category: "Heritage",
      description:
        "Taal Heritage Town is one of the most historic destinations in Batangas, famous for its well-preserved ancestral houses, Spanish colonial architecture, and rich Filipino heritage.             Visitors can explore the Basilica of St. Martin de Tours, historical museums, and traditional streets. The town is also known for its local delicacies such as Tapang Taal, Longganisang Taal, panutsa, and suman. Tourists can reach Taal by riding a bus from Manila bound for Lemery, Batangas, followed by a jeepney or tricycle to the town proper. Taal is also recognized for its traditional balisong craftsmanship, Barong Tagalog embroidery, religious celebrations, and the El Pasubat Festival. Visitors can enjoy heritage walking tours, shopping for local products, and discovering the town's history. Comfortable footwear is recommended when exploring its historical streets.",
        image:
        "https://3.bp.blogspot.com/-ruLVyJGPatM/VSFLsjaIRMI/AAAAAAAAFag/76-uSm7XPVE/s1600/taal22.jpg",
      lat: 13.8797,
      lng: 120.9234
    },
    {
      id: 2,
      name: "Laiya Beach",
      municipality: "San Juan",
      category: "Beaches",
      description:
        "Laiya Beach is a popular coastal destination in San Juan, Batangas, known for its beautiful shoreline, beach resorts, and relaxing atmosphere. It is an ideal place for families, friends, and tourists who enjoy swimming, snorkeling, beach volleyball, and other water activities. Visitors can taste delicious local foods such as grilled seafood, inihaw na pusit, sinigang na isda, and Batangas lomi. To get there, travelers can ride a bus from Manila to San Juan, Batangas, then take a jeepney or tricycle going to Laiya. The local community is known for its fishing traditions, coastal livelihood, seafood culture, and colorful town celebrations. Tourists are encouraged to respect the beach environment, bring sunscreen and drinking water, check resort fees, and avoid leaving trash along the shoreline",
      image:
        "https://www.taraletsanywhere.com/wp-content/uploads/2022/10/laiya-white-cove-beach-resort-773x580.jpg?is-pending-load=1",
      lat: 13.75,
      lng: 121.40
    },
    {
      id: 3,
    name: "Mount Batulao",
    municipality: "Nasugbu",
    category: "Mountains",
    description: "Experience an exciting hiking adventure surrounded by rolling hills and scenic mountain views.       Mount Batulao is a famous hiking destination in Nasugbu, Batangas, known for its rolling green hills, mountain ridges, and breathtaking natural scenery. It attracts hikers, campers, and nature enthusiasts who want to experience outdoor adventures and enjoy panoramic views. Local foods to try include Batangas lomi, bulalo, goto, and fresh fruits. Travelers can take a bus from Manila bound for Nasugbu, Batangas, and arrange local transportation to the designated hiking trailhead. The surrounding communities are known for agricultural activities, farming traditions, and community-based tourism. Visitors can enjoy hiking, trekking, photography, and exploring the countryside. It is important to wear proper hiking shoes, bring enough water and food, check the weather, follow trail regulations, and hire a local guide when required.",
    image: "https://1.bp.blogspot.com/-EwSGgcBFwUM/WEumVuX0YWI/AAAAAAAAMv8/kI4C8bQi8JcCn_EA9A1ZLG1Nx9Y_ijqEgCLcB/s1600/Mount%2BBatulao.jpg",
    lat: 14.05,
    lng: 120.95,
    },
    {
      id: 4,
      name: "Caleruega Church",
      municipality: "Nasugbu",
      category: "Religious Sites",
      description:
        "Visit a peaceful church and garden setting surrounded by greenery.      Caleruega Church, also known as the Transfiguration Chapel, is a peaceful religious destination in Nasugbu, Batangas, surrounded by beautiful gardens, greenery, and scenic countryside views. It is a popular place for prayer, spiritual retreats, weddings, and sightseeing. Visitors can enjoy nearby Filipino dishes such as Batangas lomi, bulalo, pancit, and local coffee. Travelers can reach the destination by taking a bus from Manila bound for Nasugbu or Tagaytay, followed by an arranged tricycle or private vehicle. The place reflects Filipino Catholic traditions, religious gatherings, spiritual reflection, and family celebrations. Visitors can explore the chapel, walk around the gardens, take photographs, and enjoy the peaceful surroundings. Guests are encouraged to wear respectful clothing, observe church guidelines, check visiting hours and entrance fees, and maintain cleanliness throughout their visit.",
      image:
        "https://4.bp.blogspot.com/-IyVsdEgGwW8/VEvdHkDFOzI/AAAAAAAAMIc/3BdqJJWDFkc/s1600/Careluega%2BChapel.JPG",
      lat: 14.05,
      lng: 120.95
    },
    {
      id: 5,
      name: "Masasa Beach",
      municipality: "Tingloy",
      category: "Beaches",
      description:
        "Discover clear water, coastal scenery, and a quiet island atmosphere.     Masasa Beach is a beautiful island destination located in Tingloy, Batangas, famous for its clear waters, scenic coastline, and peaceful tropical atmosphere. It is a favorite destination for tourists who enjoy swimming, snorkeling, beach camping where permitted, and exploring nature. Visitors can experience local island food such as freshly caught seafood, grilled fish, and adobong pusit. To reach the beach, travelers can go to an authorized port in Mabini, Batangas, take a passenger boat to Tingloy, and arrange local transportation to Masasa Beach. The island community is known for traditional fishing, coastal livelihoods, local fiestas, and marine conservation efforts. Tourists are encouraged to respect local customs, check boat schedules, bring enough cash and personal supplies, follow camping regulations, and avoid throwing garbage into the sea.",
      image:
        "https://wanderera.com/wp-content/uploads/2017/07/IMG_5276.jpg",
      lat: 13.75,
      lng: 120.95
    },
    {
      id: 6,
      name: "Taal Volcano Viewpoint",
      municipality: "Talisay",
      category: "Nature & Adventure",
      description:
        "See the famous Taal Volcano landscape from a designated viewpoint.  Taal Volcano is one of the Philippines' most famous active volcanoes, located within Taal Lake in Batangas. Its surrounding landscape offers remarkable scenery that attracts nature lovers, photographers, and tourists. Local delicacies to try include tawilis, sinaing na tulingan, Batangas lomi, and bulalo. Travelers can reach designated viewing areas around Talisay by bus, private vehicle, jeepney, or tricycle, depending on the available routes. The communities surrounding Taal Lake are known for fishing traditions, agricultural livelihoods, and local food culture. Visitors can enjoy sightseeing, nature photography, and exploring nearby lakeside attractions from permitted areas. Before traveling, tourists must check PHIVOLCS volcano bulletins and local government advisories, follow access restrictions, and avoid entering restricted volcanic areas. Safety should always come first.",
      image:
        "https://jamescarveronline.com/wp-content/uploads/2017/01/tagaytay-volcano.jpg",
      lat: 14.05,
      lng: 120.95
    }
  ];

  const grid = document.querySelector(
    "#destinationGrid, #destinationsGrid, .destination-grid, .destinations-grid"
  );

  const searchInput = document.querySelector(
    "#destinationSearch, #searchInput, .destination-search, .search-box input"
  );

  const filterButtons = [
    ...document.querySelectorAll(".filter-btn, .category-btn")
  ];

  const gallery = document.querySelector(
    "#galleryGrid, .gallery-grid"
  );

  const itineraryList = document.querySelector(
    "#itineraryList, .itinerary-list"
  );

  const dialog = document.querySelector("#destinationDialog");
  const imageDialog = document.querySelector("#imageDialog");
  const feedbackForm = document.querySelector("#feedbackForm");

  let activeCategory = "All";

  let itinerary = JSON.parse(
    localStorage.getItem("tuklasItinerary") || "[]"
  );

  // DISPLAY DESTINATIONS
  function renderDestinations() {
    if (!grid) return;

    const term = (searchInput?.value || "")
      .toLowerCase()
      .trim();

    const results = destinations.filter((destination) => {
      const matchesCategory =
        activeCategory === "All" ||
        destination.category === activeCategory;

      const matchesSearch =
        destination.name.toLowerCase().includes(term) ||
        destination.municipality.toLowerCase().includes(term) ||
        destination.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });

    grid.innerHTML = results.length
      ? results
          .map(
            (destination) => `
        <article class="destination-card">
          <img
            src="${destination.image}"
            alt="${destination.name}"
            loading="lazy"
          >

          <div class="destination-card-content">
            <span class="destination-category">
              ${destination.category}
            </span>

            <h3>${destination.name}</h3>

            <p>${destination.municipality}, Batangas</p>

            <p>${destination.description}</p>

            <button
              type="button"
              data-details="${destination.id}"
            >
              View details
            </button>

            <button
              type="button"
              data-add="${destination.id}"
            >
              Add to itinerary
            </button>
          </div>
        </article>
      `
          )
          .join("")
      : `
        <p class="empty-message">
          No destinations found. Try another search or category.
        </p>
      `;
  }

  // DESTINATION DETAILS
  function showDetails(id) {
    const destination = destinations.find(
      (item) => item.id === Number(id)
    );

    if (!destination) return;

    if (dialog) {
      dialog.innerHTML = `
        <button
          class="dialog-close"
          type="button"
          aria-label="Close"
        >
          ×
        </button>

        <span class="destination-category">
          ${destination.category}
        </span>

        <h2>${destination.name}</h2>

        <img
          src="${destination.image}"
          alt="${destination.name}"
        >

        <p>
          <strong>
            ${destination.municipality}, Batangas
          </strong>
        </p>

        <p>${destination.description}</p>

        <button
          class="button button-primary"
          type="button"
          data-add="${destination.id}"
        >
          Add to itinerary
        </button>
      `;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        alert(
          `${destination.name}\n${destination.description}`
        );
      }
    } else {
      alert(
        `${destination.name}\n` +
        `${destination.municipality}, Batangas\n` +
        `${destination.description}`
      );
    }
  }

  // SAVE ITINERARY
  function saveItinerary() {
    localStorage.setItem(
      "tuklasItinerary",
      JSON.stringify(itinerary)
    );

    renderItinerary();
  }

  // DISPLAY ITINERARY
  function renderItinerary() {
    if (!itineraryList) return;

    itineraryList.innerHTML = itinerary.length
      ? itinerary
          .map((id, index) => {
            const destination = destinations.find(
              (item) => item.id === id
            );

            if (!destination) return "";

            return `
              <li>
                <span>
                  ${index + 1}. ${destination.name}
                </span>

                <button
                  type="button"
                  data-remove="${id}"
                >
                  Remove
                </button>
              </li>
            `;
          })
          .join("")
      : `
        <li class="empty-message">
          Your itinerary is empty.
          Add destinations to start planning.
        </li>
      `;
  }

  // ADD DESTINATION TO ITINERARY
  function addToItinerary(id) {
    const numericId = Number(id);

    if (!itinerary.includes(numericId)) {
      itinerary.push(numericId);
    }

    saveItinerary();

    if (dialog?.open) {
      dialog.close();
    }
  }

  // DISPLAY GALLERY
  function renderGallery() {
    if (!gallery) return;

    gallery.innerHTML = destinations
      .map(
        (destination) => `
          <button
            class="gallery-item"
            type="button"
            data-gallery="${destination.id}"
            aria-label="View ${destination.name}"
          >
            <img
              src="${destination.image}"
              alt="${destination.name}"
              loading="lazy"
            >
          </button>
        `
      )
      .join("");
  }

  // OPEN GALLERY IMAGE
  function openGallery(id) {
    const destination = destinations.find(
      (item) => item.id === Number(id)
    );

    if (!destination || !imageDialog) return;

    imageDialog.innerHTML = `
      <button
        class="dialog-close"
        type="button"
        aria-label="Close"
      >
        ×
      </button>

      <img
        src="${destination.image}"
        alt="${destination.name}"
      >

      <p>${destination.name}</p>
    `;

    if (typeof imageDialog.showModal === "function") {
      imageDialog.showModal();
    }
  }

  // INTERACTIVE MAP
  function setupMap() {
    const mapElement = document.querySelector(
      "#map, #batangasMap, .map-container"
    );

    if (!mapElement || !window.L) return;

    const map = L.map(mapElement).setView(
      [13.85, 121.05],
      9
    );

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }
    ).addTo(map);

    destinations.forEach((destination) => {
      if (
        Number.isFinite(destination.lat) &&
        Number.isFinite(destination.lng)
      ) {
        L.marker([
          destination.lat,
          destination.lng
        ])
          .addTo(map)
          .bindPopup(`
            <strong>${destination.name}</strong>
            <br>
            ${destination.municipality}, Batangas
          `);
      }
    });
  }

  // BUTTON FUNCTIONS
  document.addEventListener("click", (event) => {
    const details = event.target.closest("[data-details]");
    const add = event.target.closest("[data-add]");
    const remove = event.target.closest("[data-remove]");
    const galleryButton = event.target.closest("[data-gallery]");

    if (details) {
      showDetails(details.dataset.details);
    }

    if (add) {
      addToItinerary(add.dataset.add);
    }

    if (remove) {
      itinerary = itinerary.filter(
        (id) => id !== Number(remove.dataset.remove)
      );

      saveItinerary();
    }

    if (galleryButton) {
      openGallery(galleryButton.dataset.gallery);
    }

    if (event.target.closest(".dialog-close")) {
      event.target.closest("dialog")?.close();
    }
  });

  // SEARCH
  searchInput?.addEventListener(
    "input",
    renderDestinations
  );

  // CATEGORY FILTER
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory =
        button.dataset.category ||
        button.textContent.trim();

      if (
        /all destinations/i.test(activeCategory) ||
        /^all$/i.test(activeCategory)
      ) {
        activeCategory = "All";
      }

      filterButtons.forEach((btn) => {
        btn.classList.toggle(
          "active",
          btn === button
        );
      });

      renderDestinations();
    });
  });

  // MOBILE MENU
  const menuToggle = document.querySelector(
    "#menuToggle, .menu-toggle"
  );

  const nav = document.querySelector(
    "#mainNav, #main-nav, nav"
  );

  menuToggle?.addEventListener("click", () => {
    nav?.classList.toggle("open");
  });

  // CLEAR ITINERARY
  document
    .querySelector("#clearItinerary, [data-clear-itinerary]")
    ?.addEventListener("click", () => {
      itinerary = [];
      saveItinerary();
    });

  // PRINT ITINERARY
  document
    .querySelector("#printItinerary, [data-print-itinerary]")
    ?.addEventListener("click", () => {
      window.print();
    });

  // FEEDBACK FORM
  feedbackForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = document.querySelector(
      "#feedbackMessage, .form-message"
    );

    if (message) {
      message.textContent =
        "Thank you for your feedback! This demo stores feedback only in this browser.";
    }

    feedbackForm.reset();
  });

  // START WEBSITE FUNCTIONS
  renderDestinations();
  renderItinerary();
  renderGallery();
  setupMap();
});
