const boutonTheme = document.querySelector("#bouton-theme");

function changerTheme(sombre) {
  if (sombre) {
    document.body.classList.add("sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    document.body.classList.remove("sombre");
    boutonTheme.textContent = "Mode sombre";
  }
}

changerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", function () {
  if (document.body.classList.contains("sombre")) {
    changerTheme(false);
    localStorage.setItem("theme", "clair");
  } else {
    changerTheme(true);
    localStorage.setItem("theme", "sombre");
  }
});

const boutonHaut = document.querySelector("#retour-haut");
const competences = document.querySelector(".competences");
const sections = document.querySelectorAll("main > section");
const liens = document.querySelectorAll("nav a");

function auDefilement() {
  if (window.scrollY > 400) {
    boutonHaut.style.display = "block";
  } else {
    boutonHaut.style.display = "none";
  }

  if (competences.getBoundingClientRect().top < window.innerHeight - 50) {
    competences.classList.add("visible");
  }

  let actuelle = "accueil";
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top < window.innerHeight / 2) {
      actuelle = sections[i].id;
    }
  }

  for (let i = 0; i < liens.length; i++) {
    if (liens[i].getAttribute("href") === "#" + actuelle) {
      liens[i].classList.add("actif");
    } else {
      liens[i].classList.remove("actif");
    }
  }
}

window.addEventListener("scroll", auDefilement);
auDefilement();

boutonHaut.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

const formulaire = document.querySelector("#formulaire");
const confirmation = document.querySelector("#confirmation");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.querySelector("#nom").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  let erreurNom = "";
  let erreurEmail = "";
  let erreurMessage = "";

  if (nom === "") {
    erreurNom = "Ce champ est obligatoire.";
  }
  if (email === "") {
    erreurEmail = "Ce champ est obligatoire.";
  } else if (!email.includes("@") || !email.includes(".")) {
    erreurEmail = "Adresse e-mail invalide (exemple : nom@domaine.com).";
  }
  if (message.length < 10) {
    erreurMessage = "Le message doit contenir au moins 10 caractères.";
  }

  document.querySelector("#erreur-nom").textContent = erreurNom;
  document.querySelector("#erreur-email").textContent = erreurEmail;
  document.querySelector("#erreur-message").textContent = erreurMessage;

  if (erreurNom === "" && erreurEmail === "" && erreurMessage === "") {
    const sujet = encodeURIComponent("Message de " + nom);
    const corps = encodeURIComponent(message + "\n\n" + nom + " - " + email);
    confirmation.textContent = "Merci ! Votre application e-mail va s'ouvrir.";
    window.location.href = "mailto:may.zaidi@esen.tn?subject=" + sujet + "&body=" + corps;
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
