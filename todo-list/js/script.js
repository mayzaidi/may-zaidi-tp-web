const formulaire = document.querySelector("#formulaire");
const champ = document.querySelector("#nouvelle-tache");
const erreur = document.querySelector("#erreur");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtres button");

let taches = [];
let filtre = "toutes";

if (localStorage.getItem("taches") !== null) {
  taches = JSON.parse(localStorage.getItem("taches"));
}

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function afficher() {
  liste.innerHTML = "";
  let restantes = 0;

  for (let i = 0; i < taches.length; i++) {
    if (!taches[i].terminee) {
      restantes++;
    }

    if (filtre === "toutes") {
      creerLigne(i);
    } else if (filtre === "actives" && !taches[i].terminee) {
      creerLigne(i);
    } else if (filtre === "terminees" && taches[i].terminee) {
      creerLigne(i);
    }
  }

  compteur.textContent = "Tâches restantes : " + restantes;
}

function creerLigne(i) {
  const li = document.createElement("li");
  if (taches[i].terminee) {
    li.className = "terminee";
  }

  const caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.checked = taches[i].terminee;
  caseACocher.ariaLabel = "Marquer comme terminée : " + taches[i].texte;
  caseACocher.addEventListener("change", function () {
    taches[i].terminee = caseACocher.checked;
    sauvegarder();
    afficher();
  });

  const texte = document.createElement("span");
  texte.className = "texte";
  texte.textContent = taches[i].texte;

  const boutonModifier = document.createElement("button");
  boutonModifier.type = "button";
  boutonModifier.textContent = "Modifier";
  boutonModifier.addEventListener("click", function () {
    modifier(i);
  });

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.addEventListener("click", function () {
    supprimer(i);
  });

  li.appendChild(caseACocher);
  li.appendChild(texte);
  li.appendChild(boutonModifier);
  li.appendChild(boutonSupprimer);
  liste.appendChild(li);
}

function modifier(i) {
  const texte = prompt("Modifier la tâche :", taches[i].texte);
  if (texte === null) {
    return;
  }
  if (texte.trim() === "") {
    erreur.textContent = "La tâche ne peut pas être vide.";
    return;
  }
  erreur.textContent = "";
  taches[i].texte = texte.trim();
  sauvegarder();
  afficher();
}

function supprimer(i) {
  taches.splice(i, 1);
  sauvegarder();
  afficher();
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const texte = champ.value.trim();
  if (texte === "") {
    erreur.textContent = "Écris une tâche avant d'ajouter.";
    return;
  }

  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  champ.value = "";
  sauvegarder();
  afficher();
});

for (let i = 0; i < boutonsFiltre.length; i++) {
  boutonsFiltre[i].addEventListener("click", function () {
    for (let j = 0; j < boutonsFiltre.length; j++) {
      boutonsFiltre[j].className = "";
    }
    boutonsFiltre[i].className = "actif";
    filtre = boutonsFiltre[i].getAttribute("data-filtre");
    afficher();
  });
}

afficher();
