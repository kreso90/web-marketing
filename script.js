const accordionItems = [
  {
    buttonIcon: "company",
    title: "Za mikro/male tvrtke",
    content:
      "Kompaktna rješenja prilagođena manjim prostorima s fleksibilnim paketima. Omogućujemo vam da bez dodatnih troškova poboljšate zadovoljstvo zaposlenika uz minimalno održavanje i maksimalnu dostupnost.",
    stats: "150+ aktivnih korisnika",
    statsIcon: "customers",
  },
  {
    buttonIcon: "arrow-trend",
    title: "Za srednje/velike tvrtke",
    content: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
  {
    buttonIcon: "home",
    title: "Za javne prostore",
    content: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    stats: "250+ aktivnih korisnika",
    statsIcon: "customers",
  },
  {
    buttonIcon: "weights",
    title: "Za teretane i fitness centre",
    content: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
];

function createAccordionButton(item, expanded = false) {
  const button = document.createElement("button");
  button.className = "accordion__button";
  button.setAttribute("aria-expanded", expanded);
  button.innerHTML = `
    <span class="accordion__icon">
      <img src="img/icons/${item.buttonIcon}.svg" alt="${item.title}">
    </span>
    <span class="accordion__label">${item.title}</span>
    <span class="accordion__arrow">
      <img src="img/icons/chevron.svg" alt="Chevron icon">
    </span>
  `;
  return button;
}

function createAccordionPanel(item) {
  const panel = document.createElement("div");
  panel.className = "accordion__panel";

  panel.innerHTML = `
    <p>${item.content}</p>
    ${
      item.stats
        ? `<div class="accordion__stats">
            ${item.statsIcon ? `<img src="img/icons/${item.statsIcon}.svg" alt="Korisnici">` : ""}
            <span>${item.stats}</span>
           </div>`
        : ""
    }`;

  return panel;
}

function createAccordionItem(item, expanded = false) {
  const wrapper = document.createElement("div");
  wrapper.className = "accordion";

  const button = createAccordionButton(item, expanded);
  const panel = createAccordionPanel(item);

  wrapper.append(button, panel);

  button.addEventListener("click", () => toggleAccordion(wrapper));

  return wrapper;
}

function toggleAccordion(clickedWrapper) {
  const allAccordions = document.querySelectorAll(".accordion");

  allAccordions.forEach((wrapper) => {
    const button = wrapper.querySelector(".accordion__button");
    const panel = wrapper.querySelector(".accordion__panel");

    const isClicked = wrapper === clickedWrapper;
    const expanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", isClicked ? !expanded : "false");
    panel.style.maxHeight =
      isClicked && !expanded ? panel.scrollHeight + "px" : 0;
  });
}

function initAccordion(items, containerSelector = ".accordions-container") {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  items.forEach((item, index) => {
    const accordionElement = createAccordionItem(item, index === 0);
    container.appendChild(accordionElement);
  });

  const panel = document.querySelector(
    '.accordion__button[aria-expanded="true"]',
  ).nextElementSibling;

  panel.style.transition = "none";
  panel.style.maxHeight = panel.scrollHeight + "px";

  panel.offsetHeight;
  panel.style.transition = "";
}

initAccordion(accordionItems);
