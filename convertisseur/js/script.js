const unites = {
  longueur: {
    "Millimètre (mm)": 0.001,
    "Centimètre (cm)": 0.01,
    "Mètre (m)": 1,
    "Kilomètre (km)": 1000
  },
  masse: {
    "Milligramme (mg)": 0.000001,
    "Gramme (g)": 0.001,
    "Kilogramme (kg)": 1,
    "Tonne (t)": 1000
  },
  temperature: {
    "Celsius (°C)": "C",
    "Fahrenheit (°F)": "F",
    "Kelvin (K)": "K"
  }
};

const categorie = document.querySelector("#categorie");
const champ = document.querySelector("#valeur");
const depart = document.querySelector("#depart");
const arrivee = document.querySelector("#arrivee");
const erreur = document.querySelector("#erreur");
const resultat = document.querySelector("#resultat");
const boutonInverser = document.querySelector("#inverser");
const formulaire = document.querySelector("#formulaire");

function remplirListes() {
  depart.innerHTML = "";
  arrivee.innerHTML = "";

  for (let nom in unites[categorie.value]) {
    depart.innerHTML += "<option>" + nom + "</option>";
    arrivee.innerHTML += "<option>" + nom + "</option>";
  }

  arrivee.selectedIndex = 1;
  convertir();
}

function convertirTemperature(valeur, de, vers) {
  let celsius = valeur;
  if (de === "F") {
    celsius = (valeur - 32) * 5 / 9;
  } else if (de === "K") {
    celsius = valeur - 273.15;
  }

  if (vers === "F") {
    return celsius * 9 / 5 + 32;
  } else if (vers === "K") {
    return celsius + 273.15;
  } else {
    return celsius;
  }
}

function convertir() {
  erreur.textContent = "";
  resultat.textContent = "";

  const texte = champ.value.trim().replace(",", ".");

  if (texte === "") {
    erreur.textContent = "Entre une valeur à convertir.";
    return;
  }
  if (!isFinite(texte)) {
    erreur.textContent = "La valeur doit être un nombre.";
    return;
  }

  const valeur = Number(texte);
  const de = unites[categorie.value][depart.value];
  const vers = unites[categorie.value][arrivee.value];
  let total;

  if (categorie.value === "temperature") {
    total = convertirTemperature(valeur, de, vers);
  } else {
    total = valeur * de / vers;
  }

  total = Number(total.toPrecision(6));
  resultat.textContent = valeur + " " + depart.value + " = " + total + " " + arrivee.value;
}

function inverser() {
  const ancien = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancien;
  convertir();
}

categorie.addEventListener("change", remplirListes);
champ.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);
boutonInverser.addEventListener("click", inverser);

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
});

remplirListes();
