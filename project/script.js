const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const topics = [
    {
        name: "Soil and Crops",
        category: "soil",
        image: "images/soil-crops-360.webp",
        alt: "Fresh harvested vegetables at a market",
        summary: "Prepare the land, improve fertility, and choose practical crop practices.",
        tips: ["Test soil texture and drainage", "Add compost before planting", "Rotate crops each season"]
    },
    {
        name: "Water and Irrigation",
        category: "water",
        image: "images/irrigation-330.webp",
        alt: "Sprinkler irrigation watering rows of crops",
        summary: "Protect water while keeping maize, vegetables, and other crops productive.",
        tips: ["Water early in the morning", "Mulch exposed soil", "Inspect drip lines weekly"]
    },
    {
        name: "Livestock and Tools",
        category: "business",
        image: "images/livestock-330.webp",
        alt: "Cattle grazing near a farm barn",
        summary: "Manage small livestock and select useful tools for a growing farm.",
        tips: ["Keep feed and water clean", "Maintain tools after use", "Plan costs before purchase"]
    }
];

const guideGrid = document.querySelector("#guide-grid");

function renderGuides(items) {
    if (!guideGrid) return;

    guideGrid.innerHTML = items.map((topic) => {
        const listItems = topic.tips.map((tip) => `<li>${tip}</li>`).join("");
        return `
            <article class="guide-card" data-category="${topic.category}">
                <span class="guide-meta">${topic.category === "business" ? "Farm Management" : `${topic.category} practice`}</span>
                <h3>${topic.name}</h3>
                <p>${topic.summary}</p>
                <ul>${listItems}</ul>
            </article>
        `;
    }).join("");
}

renderGuides(topics);

document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;
        const filtered = category === "all"
            ? topics
            : topics.filter((topic) => topic.category === category);
        renderGuides(filtered);
    });
});

const favoriteButton = document.querySelector("#favorite-tip");

function updateFavoriteButton() {
    if (!favoriteButton) return;
    const isFavorite = Boolean(localStorage.getItem("agriForwardFavorite"));
    favoriteButton.textContent = isFavorite ? "Tip saved" : "Save this tip";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
}

if (favoriteButton) {
    favoriteButton.addEventListener("click", () => {
        if (localStorage.getItem("agriForwardFavorite")) {
            localStorage.removeItem("agriForwardFavorite");
        } else {
            localStorage.setItem("agriForwardFavorite", "Mulch exposed soil to reduce water loss.");
        }
        updateFavoriteButton();
    });
}

updateFavoriteButton();

const resourceForm = document.querySelector("#resource-form");
const formStatus = document.querySelector("#form-status");
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

if (resourceForm) {
    resourceForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(resourceForm);
        const name = formData.get("name").trim();
        const topic = formData.get("topic");
        const details = formData.get("details").trim();

        if (name.length < 2) {
            formStatus.textContent = "Please enter your name.";
            return;
        }

        const request = {
            name,
            topic,
            details,
            submittedAt: new Date().toISOString()
        };

        localStorage.setItem("agriForwardResourceRequest", JSON.stringify(request));
        formStatus.textContent = `Thank you, ${name}. Your ${topic} request has been saved on this device.`;
        resourceForm.reset();
    });
}
