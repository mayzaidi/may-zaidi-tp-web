const choixPossibles = ["pierre", "feuille", "ciseaux"];

const boutonsChoix = document.querySelectorAll(".choix button");
const affichageJoueur = document.querySelector("#score-joueur");
const affichageOrdi = document.querySelector("#score-ordi");
const coups = document.querySelector("#coups");
const message = document.querySelector("#message");
const historique = document.querySelector("#historique");

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

function bloquerBoutons(bloque) {
  for (let i = 0; i < boutonsChoix.length; i++) {
    boutonsChoix[i].disabled = bloque;
  }
}

function jouer(joueur) {
  const ordi = choixPossibles[Math.floor(Math.random() * 3)];
  let resultat;
  message.className = "";

  if (joueur === ordi) {
    resultat = "Égalité";
  } else if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    resultat = "Gagné";
    scoreJoueur++;
    message.classList.add("gagne");
  } else {
    resultat = "Perdu";
    scoreOrdi++;
    message.classList.add("perdu");
  }

  manche++;
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdi.textContent = scoreOrdi;
  coups.textContent = "Moi : " + joueur + " | Ordinateur : " + ordi;
  message.textContent = resultat + " !";

  if (scoreJoueur === 5 || scoreOrdi === 5) {
    if (scoreJoueur === 5) {
      message.textContent = "Bravo, tu as gagné la partie !";
    } else {
      message.textContent = "L'ordinateur a gagné la partie.";
    }
    bloquerBoutons(true);
  }

  setTimeout(function () {
    message.classList.add("animation");
  }, 10);

  const ligne = document.createElement("li");
  ligne.textContent = "Manche " + manche + " : " + joueur + " contre " + ordi + " - " + resultat;
  historique.prepend(ligne);
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;
  affichageJoueur.textContent = 0;
  affichageOrdi.textContent = 0;
  coups.textContent = "";
  message.textContent = "À toi de jouer !";
  message.className = "";
  historique.textContent = "";
  bloquerBoutons(false);
}

for (let i = 0; i < boutonsChoix.length; i++) {
  boutonsChoix[i].addEventListener("click", function () {
    jouer(choixPossibles[i]);
  });
}

document.querySelector("#reinitialiser").addEventListener("click", reinitialiser);
