const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector("#menu");

hamburger.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

const liens = document.querySelectorAll("#menu a");

for (let i = 0; i < liens.length; i++) {
  liens[i].addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
}

const formulaire = document.querySelector("#formulaire");
const confirmation = document.querySelector("#confirmation");
const champDate = document.querySelector("#date");

const maintenant = new Date();
let mois = maintenant.getMonth() + 1;
let jour = maintenant.getDate();
if (mois < 10) {
  mois = "0" + mois;
}
if (jour < 10) {
  jour = "0" + jour;
}
const aujourdhui = maintenant.getFullYear() + "-" + mois + "-" + jour;
champDate.min = aujourdhui;

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.querySelector("#nom").value.trim();
  const date = champDate.value;
  const personnes = Number(document.querySelector("#personnes").value);

  let erreurNom = "";
  let erreurDate = "";
  let erreurPersonnes = "";

  if (nom === "") {
    erreurNom = "Ce champ est obligatoire.";
  }
  if (date === "" || date < aujourdhui) {
    erreurDate = "Choisissez une date à partir d'aujourd'hui.";
  }
  if (!Number.isInteger(personnes) || personnes < 1 || personnes > 20) {
    erreurPersonnes = "Indiquez un nombre entier entre 1 et 20.";
  }

  document.querySelector("#erreur-nom").textContent = erreurNom;
  document.querySelector("#erreur-date").textContent = erreurDate;
  document.querySelector("#erreur-personnes").textContent = erreurPersonnes;

  if (erreurNom === "" && erreurDate === "" && erreurPersonnes === "") {
    confirmation.textContent = "Merci, votre demande est valide (démo, rien n'est envoyé).";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
