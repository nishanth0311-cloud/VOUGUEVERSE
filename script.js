// ==========================================
// VOGUEVERSE - PERSONAL FASHION STYLIST
// ==========================================

// SHIRT / TOP COLOURS

const shirtColourOptions = [
  { name: "White", hex: "#ffffff" },
  { name: "Black", hex: "#171717" },
  { name: "Blue", hex: "#4169a1" },
  { name: "Navy Blue", hex: "#172b4d" },
  { name: "Sky Blue", hex: "#87ceeb" },
  { name: "Grey", hex: "#808080" },
  { name: "Beige", hex: "#d8c3a5" },
  { name: "Cream", hex: "#fffdd0" },
  { name: "Brown", hex: "#795548" },
  { name: "Pink", hex: "#e8a0b5" },
  { name: "Red", hex: "#c62828" },
  { name: "Green", hex: "#477a53" },
  { name: "Olive", hex: "#808000" },
  { name: "Purple", hex: "#7851a9" },
];

// PANT / BOTTOM COLOURS

const pantColourOptions = [
  { name: "Black", hex: "#171717" },
  { name: "White", hex: "#ffffff" },
  { name: "Blue", hex: "#4169a1" },
  { name: "Navy Blue", hex: "#172b4d" },
  { name: "Grey", hex: "#808080" },
  { name: "Light Grey", hex: "#c0c0c0" },
  { name: "Beige", hex: "#d8c3a5" },
  { name: "Cream", hex: "#fffdd0" },
  { name: "Brown", hex: "#795548" },
  { name: "Khaki", hex: "#c3b091" },
  { name: "Olive", hex: "#808000" },
  { name: "Dark Blue", hex: "#243b64" },
];

// FASHION STYLES

const styles = ["Casual", "Streetwear", "Old Money", "Formal"];

const styleDescriptions = {
  Casual: "Relaxed and comfortable everyday outfits.",
  Streetwear: "Modern, bold and urban-inspired outfits.",
  "Old Money": "Elegant, classic and timeless combinations.",
  Formal: "Smart and polished outfits for special occasions.",
};

// MEN'S AND WOMEN'S TOPS

const garmentTypes = {
  Men: {
    Casual: ["Casual shirt", "Polo shirt", "T-shirt", "Linen shirt"],
    Streetwear: [
      "Oversized T-shirt",
      "Graphic T-shirt",
      "Oversized shirt",
      "Hoodie",
    ],
    "Old Money": [
      "Linen shirt",
      "Oxford shirt",
      "Knit polo",
      "Classic sweater",
    ],
    Formal: ["Formal shirt", "Dress shirt", "Tailored shirt", "Classic shirt"],
  },

  Women: {
    Casual: ["Casual top", "Cotton shirt", "Basic T-shirt", "Blouse"],
    Streetwear: [
      "Oversized T-shirt",
      "Graphic top",
      "Crop top",
      "Relaxed shirt",
    ],
    "Old Money": [
      "Linen blouse",
      "Classic shirt",
      "Knit top",
      "Elegant blouse",
    ],
    Formal: [
      "Formal blouse",
      "Structured shirt",
      "Elegant top",
      "Classic blouse",
    ],
  },
};

// MEN'S AND WOMEN'S BOTTOMS

const bottomTypes = {
  Men: {
    Casual: ["Chinos", "Jeans", "Casual trousers"],
    Streetwear: ["Cargo pants", "Baggy jeans", "Joggers"],
    "Old Money": ["Tailored trousers", "Pleated trousers", "Classic chinos"],
    Formal: ["Formal trousers", "Tailored pants", "Dress trousers"],
  },

  Women: {
    Casual: ["Straight jeans", "Wide-leg pants", "Casual trousers"],
    Streetwear: ["Cargo pants", "Baggy jeans", "Wide-leg jeans"],
    "Old Money": ["Tailored trousers", "Pleated pants", "Wide-leg trousers"],
    Formal: ["Formal trousers", "Straight pants", "Tailored pants"],
  },
};

// SHOES

const shoes = {
  Casual: ["White sneakers", "Loafers", "Casual flats"],
  Streetwear: ["Chunky sneakers", "High-top sneakers", "Street-style shoes"],
  "Old Money": ["Leather loafers", "Ballet flats", "Classic leather shoes"],
  Formal: ["Formal leather shoes", "Dress shoes", "Elegant heels"],
};

// ACCESSORIES

const accessories = {
  Casual: ["Watch", "Simple belt", "Minimal accessories"],
  Streetwear: ["Cap", "Crossbody bag", "Statement accessories"],
  "Old Money": ["Classic watch", "Leather belt", "Minimal jewellery"],
  Formal: ["Elegant watch", "Classic belt", "Simple jewellery"],
};

// GLOBAL VARIABLES

let currentGender = "Men";
let currentStyle = "";
let currentOutfits = [];
let selectedOutfit = null;

const IMAGE_API_URL = "http://127.0.0.1:8000/api/generate-outfit-image";

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    console.error("Page not found:", pageId);
    return;
  }

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  targetPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// HOME PAGE

function showHome() {
  showPage("home");
}

// EXPLORE COLLECTION BUTTON

function showStyles() {
  showPage("stylesPage");
}

// Keep compatibility with the previous function name

function chooseAudience() {
  showStyles();
}

// SELECT MEN OR WOMEN

function selectGender(gender) {
  if (gender !== "Men" && gender !== "Women") {
    console.error("Invalid gender:", gender);
    return;
  }

  currentGender = gender;

  showWardrobe();
}

// WARDROBE PAGE

function showWardrobe() {
  renderColourOptions("shirtColours", shirtColourOptions, "shirt");

  renderColourOptions("pantColours", pantColourOptions, "pant");

  const message = document.getElementById("wardrobeMessage");

  if (message) {
    message.textContent = "";
  }

  showPage("wardrobePage");
}

// ==========================================
// COLOUR SELECTION
// ==========================================

function renderColourOptions(containerId, colours, type) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.error("Colour container not found:", containerId);
    return;
  }

  container.innerHTML = colours
    .map(
      (colour) => `
        <label class="colour-option">
          <input
            type="checkbox"
            name="${type}Colour"
            value="${colour.name}"
          >

          <span
            class="colour-dot"
            style="background:${colour.hex}"
          ></span>

          ${colour.name}
        </label>
      `,
    )
    .join("");
}

// ==========================================
// GENERATE OUTFIT COMBINATIONS
// ==========================================

function generateWardrobeOutfits() {
  const shirts = [
    ...document.querySelectorAll('input[name="shirtColour"]:checked'),
  ].map((input) => input.value);

  const pants = [
    ...document.querySelectorAll('input[name="pantColour"]:checked'),
  ].map((input) => input.value);

  const message = document.getElementById("wardrobeMessage");

  if (shirts.length === 0 || pants.length === 0) {
    if (message) {
      message.textContent =
        "Please select at least one shirt colour and one pant colour.";
    }

    return;
  }

  currentOutfits = [];

  styles.forEach((style) => {
    const topList = garmentTypes[currentGender][style];

    const bottomList = bottomTypes[currentGender][style];

    let number = 1;

    shirts.forEach((shirt, shirtIndex) => {
      pants.forEach((pant, pantIndex) => {
        const outfit = {
          id: `${style}-${shirt}-${pant}-${number}`,

          number: number,

          name: `${style} Look ${number}`,

          gender: currentGender,

          style: style,

          shirtColour: shirt,

          pantColour: pant,

          top: topList[(shirtIndex + pantIndex) % topList.length],

          bottom: bottomList[(shirtIndex + pantIndex) % bottomList.length],

          shoes: shoes[style][(shirtIndex + pantIndex) % shoes[style].length],

          accessories:
            accessories[style][
              (shirtIndex + pantIndex) % accessories[style].length
            ],

          description: styleDescriptions[style],

          tip: getStylingTip(style, shirt, pant),

          imageUrl: null,
        };

        currentOutfits.push(outfit);

        number++;
      });
    });
  });

  currentStyle = "All Styles";

  document.getElementById("galleryEyebrow").textContent =
    `${currentGender.toUpperCase()} COLLECTION`;

  document.getElementById("galleryTitle").textContent =
    "Your Wardrobe Combinations";

  document.getElementById("galleryDescription").textContent =
    "Every combination below uses only the colours you selected.";

  renderOutfits();

  showPage("galleryPage");
}

// ==========================================
// STYLING TIPS
// ==========================================

function getStylingTip(style, shirt, pant) {
  if (style === "Casual") {
    return "Keep the look comfortable. Add clean shoes and simple accessories.";
  }

  if (style === "Streetwear") {
    return "Try relaxed fitting clothes and add sneakers for an urban look.";
  }

  if (style === "Old Money") {
    return "Choose neat fitting clothes and keep accessories minimal.";
  }

  return "Keep the outfit well-fitted and choose elegant accessories.";
}

// ==========================================
// STYLE FILTER
// ==========================================

function openStyle(style) {
  if (!styles.includes(style)) {
    console.error("Invalid style:", style);
    return;
  }

  currentStyle = style;

  const filtered = currentOutfits.filter((outfit) => outfit.style === style);

  currentOutfits = filtered;

  document.getElementById("galleryTitle").textContent = style;

  document.getElementById("galleryDescription").textContent =
    styleDescriptions[style];

  renderOutfits();

  showPage("galleryPage");
}

// ==========================================
// FIND AN OUTFIT
// ==========================================

function findOutfitById(id) {
  return (
    currentOutfits.find((item) => item.id === id) ||
    (selectedOutfit && selectedOutfit.id === id ? selectedOutfit : null) ||
    getFavourites().find((item) => item.id === id)
  );
}

// ==========================================
// OUTFIT GALLERY
// ==========================================

function renderOutfits() {
  const grid = document.getElementById("outfitGrid");

  if (!grid) {
    console.error("Outfit gallery not found.");
    return;
  }

  const sortSelect = document.getElementById("sortSelect");

  const sort = sortSelect ? sortSelect.value : "default";

  let outfits = [...currentOutfits];

  if (sort === "name") {
    outfits.sort((a, b) => a.name.localeCompare(b.name));
  }

  document.getElementById("outfitCount").textContent =
    `${outfits.length} combinations`;

  if (outfits.length === 0) {
    grid.innerHTML = "<p>No combinations available.</p>";
    return;
  }

  grid.innerHTML = outfits.map((outfit) => createOutfitCard(outfit)).join("");
}

// ==========================================
// OUTFIT IMAGE SECTION
// ==========================================

function outfitImageMarkup(outfit, location) {
  const imageId = `outfitImage-${location}-${encodeURIComponent(outfit.id)}`;

  const statusId = `outfitImageStatus-${location}-${encodeURIComponent(outfit.id)}`;

  const buttonId = `outfitImageButton-${location}-${encodeURIComponent(outfit.id)}`;

  return `
    <div class="outfit-image-section">

      <div class="outfit-image-frame" id="${imageId}">

        ${
          outfit.imageUrl
            ? `
              <img
                src="${outfit.imageUrl}"
                alt="${outfit.gender} outfit with ${outfit.shirtColour} ${outfit.top} and ${outfit.pantColour} ${outfit.bottom}"
                loading="lazy"
              >
            `
            : `
              <div class="outfit-image-placeholder">

                <span class="outfit-image-placeholder-icon">
                  ✦
                </span>

                <strong>YOUR OUTFIT, ON A MODEL</strong>

                <span>
                  Generate a visual reference for this combination.
                </span>

              </div>
            `
        }

      </div>

      <button
        type="button"
        class="generate-image-button"
        id="${buttonId}"
        onclick="generateOutfitImage('${encodeURIComponent(outfit.id)}', '${location}')"
      >
        ${outfit.imageUrl ? "REGENERATE MODEL IMAGE" : "GENERATE MODEL IMAGE"}
      </button>

      <p
        class="outfit-image-status"
        id="${statusId}"
        aria-live="polite"
      ></p>

    </div>
  `;
}

// ==========================================
// CREATE OUTFIT CARD
// ==========================================

function createOutfitCard(outfit) {
  const saved = getFavourites().some((item) => item.id === outfit.id);

  return `
    <div class="outfit-card">

      <span class="combination-number">
        LOOK ${outfit.number}
      </span>

      ${outfitImageMarkup(outfit, "card")}

      <div class="combination-preview">

        <span>TOP</span>

        <strong>${outfit.shirtColour}</strong>

        <span>WITH</span>

        <span>BOTTOM</span>

        <strong>${outfit.pantColour}</strong>

      </div>

      <h3>${outfit.name}</h3>

      <p>${outfit.gender} · ${outfit.style}</p>

      <div class="card-actions">

        <button
          type="button"
          onclick="openOutfit('${encodeURIComponent(outfit.id)}')"
        >
          VIEW OUTFIT
        </button>

        <button
          type="button"
          onclick="toggleFavourite('${encodeURIComponent(outfit.id)}')"
        >
          ${saved ? "♥ SAVED" : "♡ SAVE"}
        </button>

      </div>

    </div>
  `;
}

// ==========================================
// GENERATE AI MODEL IMAGE
// ==========================================

async function generateOutfitImage(encodedId, location = "card") {
  const id = decodeURIComponent(encodedId);

  const outfit = findOutfitById(id);

  if (!outfit) {
    console.error("Outfit not found:", id);
    return;
  }

  const imageId = `outfitImage-${location}-${encodeURIComponent(id)}`;

  const buttonId = `outfitImageButton-${location}-${encodeURIComponent(id)}`;

  const statusId = `outfitImageStatus-${location}-${encodeURIComponent(id)}`;

  const imageFrame = document.getElementById(imageId);

  const button = document.getElementById(buttonId);

  const status = document.getElementById(statusId);

  if (!imageFrame || !button) {
    console.error("Image section or button not found.");
    return;
  }

  button.disabled = true;

  button.textContent = "GENERATING...";

  if (status) {
    status.textContent =
      "Creating your fashion reference image. Please wait...";
  }

  try {
    const response = await fetch(IMAGE_API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        gender: outfit.gender,

        style: outfit.style,

        top: outfit.top,

        shirt_colour: outfit.shirtColour,

        bottom: outfit.bottom,

        pant_colour: outfit.pantColour,

        shoes: outfit.shoes,

        accessories: outfit.accessories,

        prompt: `
          Create a realistic luxury fashion catalogue photograph.

          Model:
          Full-body ${outfit.gender === "Men" ? "male" : "female"} fashion model.

          Outfit:
          ${outfit.shirtColour} ${outfit.top}.
          ${outfit.pantColour} ${outfit.bottom}.

          Fashion style:
          ${outfit.style}.

          Footwear:
          ${outfit.shoes}.

          Accessories:
          ${outfit.accessories}.

          Requirements:
          Show the entire person from head to toe.
          Make the selected clothing colours accurate.
          Use professional fashion photography.
          Use a clean neutral studio background.
          Use a natural standing pose.
          Do not add text, logos, collage panels or extra people.
        `,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();

      throw new Error(errorText || `Server error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.success || !data.image_url) {
      throw new Error(data.message || "No generated image was returned.");
    }

    const imageUrl = new URL(data.image_url, "http://127.0.0.1:8000").href;

    // SAVE GENERATED IMAGE

    outfit.imageUrl = imageUrl;

    if (selectedOutfit && selectedOutfit.id === id) {
      selectedOutfit.imageUrl = imageUrl;
    }

    // UPDATE FAVOURITE IMAGE

    const favourites = getFavourites();

    const favouriteIndex = favourites.findIndex((item) => item.id === id);

    if (favouriteIndex !== -1) {
      favourites[favouriteIndex].imageUrl = imageUrl;

      localStorage.setItem("vogueverseFavourites", JSON.stringify(favourites));
    }

    // LOAD IMAGE BEFORE DISPLAYING

    const image = new Image();

    image.onload = function () {
      image.alt = `${outfit.gender} model wearing ${outfit.shirtColour} ${outfit.top} with ${outfit.pantColour} ${outfit.bottom}`;

      image.style.width = "100%";
      image.style.height = "100%";
      image.style.objectFit = "cover";

      imageFrame.innerHTML = "";

      imageFrame.appendChild(image);

      button.disabled = false;

      button.textContent = "REGENERATE MODEL IMAGE";

      if (status) {
        status.textContent = "Your model image is ready!";
      }

      console.log("Image displayed successfully:", imageUrl);
    };

    image.onerror = function () {
      outfit.imageUrl = null;

      button.disabled = false;

      button.textContent = "TRY AGAIN";

      if (status) {
        status.textContent = "Image was generated, but could not be displayed.";
      }

      console.error("Generated image could not be loaded:", imageUrl);
    };

    image.src = imageUrl;
  } catch (error) {
    console.error("Outfit image generation failed:", error);

    button.disabled = false;

    button.textContent = outfit.imageUrl
      ? "REGENERATE MODEL IMAGE"
      : "TRY AGAIN";

    if (status) {
      status.textContent = "Image generation failed. Please try again.";
    }
  }
}

// ==========================================
// OUTFIT DETAILS
// ==========================================

function openOutfit(encodedId) {
  const id = decodeURIComponent(encodedId);

  const outfit = findOutfitById(id);

  if (!outfit) {
    console.error("Outfit not found:", id);
    return;
  }

  selectedOutfit = outfit;

  const saved = getFavourites().some((item) => item.id === outfit.id);

  document.getElementById("outfitDetails").innerHTML = `

    <p class="eyebrow">
      ${outfit.gender.toUpperCase()} · ${outfit.style.toUpperCase()}
    </p>

    <h1>${outfit.name}</h1>

    <div class="details-layout">

      <div class="combination-display">

        ${outfitImageMarkup(outfit, "details")}

        <h2>Your Look</h2>

        <div class="detail-colour">
          <span>${outfit.top}</span>
          <strong>${outfit.shirtColour}</strong>
        </div>

        <div class="detail-colour">
          <span>${outfit.bottom}</span>
          <strong>${outfit.pantColour}</strong>
        </div>

        <p class="look-number">
          VOGUEVERSE LOOK ${outfit.number}
        </p>

      </div>

      <div class="detail-information">

        <h2>Outfit Details</h2>

        <p>${outfit.description}</p>

        <h2>Footwear</h2>

        <p>${outfit.shoes}</p>

        <h2>Accessories</h2>

        <p>${outfit.accessories}</p>

        <h2>Styling Tip</h2>

        <p>${outfit.tip}</p>

        <div class="detail-buttons">

          <button
            type="button"
            onclick="toggleFavourite('${encodeURIComponent(outfit.id)}')"
          >
            ${saved ? "♥ REMOVE FAVOURITE" : "♡ ADD TO FAVOURITES"}
          </button>

        </div>

      </div>

    </div>
  `;

  showPage("detailsPage");
}

// ==========================================
// FAVOURITES
// ==========================================

function getFavourites() {
  try {
    const favourites = JSON.parse(
      localStorage.getItem("vogueverseFavourites") || "[]",
    );

    return Array.isArray(favourites) ? favourites : [];
  } catch (error) {
    console.error("Could not read favourites:", error);
    return [];
  }
}

function toggleFavourite(encodedId) {
  const id = decodeURIComponent(encodedId);

  const outfit =
    currentOutfits.find((item) => item.id === id) ||
    (selectedOutfit && selectedOutfit.id === id ? selectedOutfit : null) ||
    getFavourites().find((item) => item.id === id);

  if (!outfit) {
    console.error("Cannot find outfit to save:", id);
    return;
  }

  let favourites = getFavourites();

  const exists = favourites.some((item) => item.id === id);

  if (exists) {
    favourites = favourites.filter((item) => item.id !== id);
  } else {
    favourites.push(outfit);
  }

  localStorage.setItem("vogueverseFavourites", JSON.stringify(favourites));

  if (document.getElementById("detailsPage").classList.contains("active")) {
    openOutfit(encodeURIComponent(id));
  } else if (
    document.getElementById("favouritesPage").classList.contains("active")
  ) {
    showFavourites();
  } else {
    renderOutfits();
  }
}

// SHOW FAVOURITES PAGE

function showFavourites() {
  const favourites = getFavourites();

  const grid = document.getElementById("favouritesGrid");

  if (!grid) {
    console.error("Favourites gallery not found.");
    return;
  }

  if (favourites.length === 0) {
    grid.innerHTML = "<p>You haven't saved any outfits yet.</p>";
  } else {
    grid.innerHTML = favourites
      .map((outfit) => createOutfitCard(outfit))
      .join("");
  }

  showPage("favouritesPage");
}

// ==========================================
// BACK NAVIGATION
// ==========================================

function backToStyles() {
  showPage("stylesPage");
}

function backToGallery() {
  showPage("galleryPage");
  renderOutfits();
}

// ==========================================
// NAVBAR ACTIVE LINK
// ==========================================

function setActiveNav(element) {
  document.querySelectorAll(".navbar nav .nav-link").forEach((link) => {
    link.classList.remove("active");
  });

  if (element) {
    element.classList.add("active");
  }
}

// ==========================================
// START WEBSITE
// ==========================================

showHome();
