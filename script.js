////////////////////////////////////////////////////////////////// MENU
const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menuToggle");

function setMenu(open) {
  menu.classList.toggle("hidden", !open);
  menu.classList.toggle("flex", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.textContent = open ? "Chiudi" : "Menu";
}

menuToggle.addEventListener("click", () =>
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true")
);
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

////////////////////////////////////////////////////////////////// LUCE DI SFONDO
const glow = document.getElementById("glow");
const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);
const light = { x: innerWidth * 0.5, y: innerHeight * 0.35 };
let cursor = { ...light };
let lightFrame = null;

function moveLight() {
  const dx = cursor.x - light.x;
  const dy = cursor.y - light.y;
  light.x += dx * 0.1;
  light.y += dy * 0.1;
  glow.style.transform = `translate(${light.x}px, ${light.y}px)`;
  // si ferma quando ha raggiunto il cursore
  lightFrame =
    Math.abs(dx) + Math.abs(dy) > 0.5 ? requestAnimationFrame(moveLight) : null;
}

window.addEventListener("pointermove", (e) => {
  if (!canHover.matches || e.pointerType === "touch") return;
  cursor = { x: e.clientX, y: e.clientY };
  lightFrame ??= requestAnimationFrame(moveLight);
});

////////////////////////////////////////////////////////////////// PARALLAX CARD
// Solo con il mouse: sul touch bloccherebbe lo scroll della pagina
const card = document.getElementById("parallax-image");
const MAX_ROTATION = 12;
const REST = { rotateX: 0, rotateY: 0, x: 0, y: 0, scale: 1 };

let current = { ...REST };
let target = REST;
let frame = null;

function tilt() {
  let moving = false;
  for (const key in current) {
    const delta = target[key] - current[key];
    if (Math.abs(delta) > 0.001) moving = true;
    current[key] += delta * 0.12;
  }
  card.style.transform = `perspective(1000px) rotateX(${current.rotateX}deg) rotateY(${current.rotateY}deg) translate(${current.x}px, ${current.y}px) scale(${current.scale})`;
  frame = moving ? requestAnimationFrame(tilt) : null; // si ferma quando la card è a riposo
}

function tiltTo(next) {
  target = next;
  frame ??= requestAnimationFrame(tilt);
}

// Ascolta il contenitore, che resta fermo mentre la card si inclina
card.parentElement.addEventListener("mousemove", (e) => {
  if (!canHover.matches) return;
  const rect = card.parentElement.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);
  const clamp = (n) => Math.max(-1, Math.min(1, n));
  tiltTo({
    rotateX: -clamp(dy / (card.offsetHeight / 2)) * MAX_ROTATION,
    rotateY: clamp(dx / (card.offsetWidth / 2)) * MAX_ROTATION,
    x: dx * 0.015,
    y: dy * 0.015,
    scale: 1.05,
  });
});
card.parentElement.addEventListener("mouseleave", () => tiltTo(REST));

//////////////////////////////////////////////////////////////////// EMAILJS
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("formStatus");
const submitButton = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // blocca il reload
  submitButton.disabled = true;
  submitButton.textContent = "Invio in corso…";
  formStatus.textContent = "";
  try {
    await emailjs.sendForm("service_eldai5h", "template_w6s8tqs", form, {
      publicKey: "9cPYeOjOwADUAgONr",
    });
    form.reset();
    formStatus.textContent = "Messaggio inviato. Grazie!";
  } catch (err) {
    console.error("EmailJS error:", err);
    formStatus.textContent =
      "Invio non riuscito. Il testo è ancora qui: riprova, oppure scrivimi a marci.croci06@gmail.com.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Invia Messaggio";
  }
});

/////////////////////////////////////////////////////////////////// PROGETTI
const SLOW_START =
  "La demo è su un server gratuito: il primo avvio può richiedere un paio di minuti.";

const projects = {
  phelsuma: {
    title: "Phelsuma Vibes",
    img: "./resources/img/progetti/phelsuma-vibes.webp",
    desc: "Phelsuma Vibes è un sito web che cerca di diffondere la conoscenza di una specie di rettile esotica. Infatti fornisce dettagli utili sui gechi Phelsuma del Madagascar, con la possibilità di contattare un allevatore certificato per entrarne in possesso o chiedere informazioni.",
    tags: ["HTML", "JavaScript", "CSS", "Progetto Personale"],
    view: "https://phelsuma-vibes.netlify.app",
    code: "https://github.com/MarcelloCroci/Phelsuma-Vibes",
  },
  pack2go: {
    title: "Pack2Go",
    img: "./resources/img/progetti/pack2go.webp",
    desc: "Pack2Go è una piattaforma web che connette il pubblico a una rete nazionale di centri multimediali. Grazie a un catalogo completo di risorse hardware e software, gli utenti possono ricercare, prenotare e prendere in prestito ciò di cui hanno bisogno in pochi clic.",
    tags: [
      "HTML",
      "JavaScript",
      "TailwindCSS",
      "NodeJS",
      "Progetto Scolastico",
    ],
    view: "https://pack2go.onrender.com",
    note: SLOW_START,
    code: "https://github.com/MarcelloCroci/Pack2Go",
  },
  bibliosauro: {
    title: "Bibliosauro",
    img: "./resources/img/progetti/bibliosauro.webp",
    desc: "Bibliosauro è una web app progettata per gestire le attività di una biblioteca. Il suo obiettivo è semplificare il più possibile il lavoro di un bibliotecario, rendendo tracciabili i prestiti dei libri.",
    tags: ["HTML", "JavaScript", "CSS", "NodeJS", "Progetto Scolastico"],
    view: "https://bibliosauro.onrender.com",
    note: SLOW_START,
    code: "https://github.com/MarcelloCroci/Bibliosauro",
  },
  pixel: {
    title: "PixelCraft",
    img: "./resources/img/progetti/pixelcraft.webp",
    desc: "PixelCraft è un sito che mostra lo sviluppo della pixel art, dalla sua nascita per necessità all'utilizzo odierno per avere uno stile retro.",
    tags: ["HTML", "JavaScript", "CSS", "Progetto Personale"],
    view: "https://marcellocroci.github.io/PixelCraft/",
    code: "https://github.com/MarcelloCroci/PixelCraft",
  },
};

const modal = document.getElementById("modal");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const p = projects[button.dataset.project];
    document.getElementById("modalImg").src = p.img;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalTags").replaceChildren(
      ...p.tags.map((t) => {
        const span = document.createElement("span");
        span.className = "text-xs border border-neutral-600 px-2 py-1";
        span.textContent = t;
        return span;
      })
    );
    const note = document.getElementById("modalNote");
    note.textContent = p.note ?? "";
    note.hidden = !p.note;
    document.getElementById("modalView").href = p.view;
    document.getElementById("modalCode").href = p.code;
    modal.showModal();
  });
});

/////////////////////////////////////////////////////////////////// GALLERIA
const lightbox = document.getElementById("lightbox");

document.querySelectorAll("#gallery button").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("lightboxImg").src = button.querySelector("img").src;
    document.getElementById("lightboxTitle").textContent = button.dataset.title;
    lightbox.showModal();
  });
});

// Chiusura con X o clic sullo sfondo (Esc è gestito da <dialog>)
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    const r = dialog.getBoundingClientRect();
    const outside =
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    if (outside || e.target.closest("[data-close]")) dialog.close();
  });
});
