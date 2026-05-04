// problème de monty hall : il y a 3 portes, derrière l'une d'elles il y a une voiture, derrière les deux autres il y a des chèvres. Le joueur choisit une porte, puis le présentateur ouvre une porte qui contient une chèvre (et qui n'est pas la porte choisie par le joueur). Le présentateur propose alors au joueur de changer de porte. Faut-il changer de porte ou rester sur sa première porte ?

// solution : il faut changer de porte, car la probabilité de gagner la voiture en changeant de porte est de 2/3, alors que la probabilité de gagner la voiture en restant sur sa première porte est de 1/3.

// explication : au départ, il y a 3 portes, donc la probabilité de choisir la voiture est de 1/3, et la probabilité de choisir une chèvre est de 2/3.
// cas 1 : Le candidat ayant initialement choisi la porte de la chèvre 1, le présentateur ouvre la porte de la chèvre 2. La porte restante cache la voiture.
// cas 2 : Le candidat ayant initialement choisi la porte de la chèvre 2, le présentateur ouvre la porte de la chèvre 1. La porte restante cache la voiture.
// cas 3 : Le candidat ayant initialement choisi la porte de la voiture, le présentateur ouvre la porte d'une des deux chèvres. La porte restante cache une chèvre.

// On voit ici aisément que dans 2 cas sur 3, la porte restante cache la voiture.
// Essayons de le prouver par une simulation numérique

// implémentation en JavaScript :

// fonction qui retourne un nombre aléatoire entre min (inclus) et max (inclus)

function hasard(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function montyHall(changerPorte) {
  // 0 : voiture, 1 : chèvre, 2 : chèvre
  const portes = [0, 1, 2];

  // le joueur choisit une porte au hasard
  // ...

  let doorUser = (hasard(0, 2));
  console.log(doorUser())

  // le présentateur ouvre une porte avec une chèvre (qui n'est pas la porte choisie par le joueur)
  // ...

  let doorPresenter = (hasard(0, 2)) => {
    if (doorUser() == doorPresenter()) {
      doorPresenter(hasard(0, 2));
    } else return doorPresenter();
    console.log(doorPresenter())
  };

  // le présentateur propose au joueur de changer de porte
  if (changerPorte) {

    portes.find( door =>  door != doorPresenter() && doorUser() ) 
    // le joueur change de porte, il choisit la porte qui n'est ni la porte choisie au départ, ni la porte ouverte par le présentateur
    // ...
    doorUser(changerPorte);
  } else {
    let victory = false;

    switch (doorUser()) {
      case 0:
        console.log("Vous avez gagne la voiture");
        victory = true;
        break;
      case 1:
        console.log("Vous avez gagne la chevre");
        break;
      case 2:
        console.log("Vous avez gagne la chevre");
        break;
      default:
        console.log("Vous n'avez pas fait votre choix");
    }
  }

  // le joueur gagne si la porte choisie contient la voiture (on renvoie true si le joueur gagne, false sinon)
  // ...
}

// test de la fonction montyHall
let victoiresChangement = 0;
let victoiresRester = 0;
const nbEssais = 100000;
for (let i = 0; i < nbEssais; i++) {
  if (montyHall(true)) {
    victoiresChangement++;
  }
  if (montyHall(false)) {
    victoiresRester++;
  }
}
console.log(
  `Changer de porte (${victoiresChangement} victoires) : ${(victoiresChangement / nbEssais) * 100}% de victoires`,
);
console.log(
  `Rester sur sa porte (${victoiresRester} victoires) : ${(victoiresRester / nbEssais) * 100}% de victoires`,
);
