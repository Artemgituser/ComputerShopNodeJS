import { response } from "express";

console.log("toto");

//ex.1
function saluer(str) {
  return "Bonjour, " + str + "!";
}
console.log("Saluer Alice. ", saluer("Alice")); // "Bonjour, Alice !"

//ex.2
let carre = (n) => (n *= n);

console.log("Carré de 5 = ", carre(5)); // 25

//ex.3

let somme = (n1, n2) => n1 + n2;

console.log("Somme de 5 et 3 = ", somme(5, 3)); // 8

//ex.4

// let sommeTableau = (nums) => {
//   let sum = 0;
//   nums.forEach((element) => {
//     sum = element + element;
//   });
//   return sum;
// };

console.log("Somme de [1, 2, 3]", sommeTableau([1, 2, 3])); // 6

//ex.5

let executer = (func) => func();

executer(() => console.log("Hello !"));

//ex.6

let executerNfois = (func, nb) => {
  for (let i = 1; i < nb; i++) {
    func();
  }
};

executerNfois(() => console.log("Hello !"), 3);
//  "Hello !\nHello !\nHello !"

//ex.7
let executerAvecParametre = (func, nombre) => func(nombre);

executerAvecParametre(function (nombre) {
  console.log("Nombre:", nombre);
}, 5); // "Nombre: 5"

//ex.8

let sommeRecursif = (n) => {
  /*  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum = n + sommeRecursif(n - 1);
  }
  return sum; */

  if (n === 0) return 0;
  return n + sommeRecursif(n - 1);
};

console.log("Somme de 5:", sommeRecursif(5)); // Somme de 5: 15
// ex 9-15

// ex

//ex.16
const nombres = [5, 3, 8, 1, 9, 2];

let nombreLePlusGrand = (nombres) => {
  let max = nombres[0];
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] > max) {
      max = nombres[i];
    }
  }
  return max;
};

console.log("Nombre le plus grand:", nombreLePlusGrand(nombres)); // 9

//ex.17

let nombreLePlusPetit = (nombres) => {
  let max = nombres[0];
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] < max) {
      max = nombres[i];
    }
  }
  return max;
};

console.log("Nombre le plus petit:", nombreLePlusPetit(nombres)); // 1

//ex.18
const mots = ["Alice", "Bob", "Charlie", "Alice", "Bob"];

let compterMot = (mots, nom) => {
  let nombre = 0;
  for (let item of mots) {
    if (item === nom) {
      nombre++;
    }
  }
  return nombre;
};

console.log("Nombre de 'Alice':", compterMot(mots, "Alice")); // 2

//ex.19
// Trouver la personne de nom "Bob", retourne { nom: "Bob", age: 25 }

// Trouver les personnes de plus de 30 ans, retourne
// [{ nom: "Alice", age: 30 }, { nom: "Charlie", age: 35 }]

// Trouver la personne qui a exactement 25 ans, retourne { nom: "Bob", age: 25 }

// Retourner un tableau avec les noms des personnes, retourne ["Alice", "Bob", "Charlie"]

// Trouver la somme des âges, retourne 91
const personnes = [
  { nom: "Alice", age: 31 },
  { nom: "Bob", age: 25 },
  { nom: "Charlie", age: 35 },
];

// let p = personnes.find((item) => item.nom === "Bob");
//let p = personnes.filter((item) => item.age > 30);
// let p = personnes.find((item) => item.age == 25);
// let p = personnes.map((item) => item.nom);
// let p = personnes.reduce((acc, item) => acc + item.age, 0);
// console.log(p);

// ex. 20
const valeurs = [1, 2, 3, 4, 5];

function valeurPresente(valeurs, n) {
  let tf = "False";
  for (let item of valeurs) {
    if (item == n) {
      tf = "True";
    }
  }
  return tf;
}

console.log("Valeur 3 présente:", valeurPresente(valeurs, 3)); // true
console.log("Valeur 6 présente:", valeurPresente(valeurs, 6)); // false

//ex. 21

function multiplierPar2(valeurs) {
  let result = valeurs.map((item) => item * 2);
  return result;
}

console.log("Tableau multiplié par 2:", multiplierPar2(valeurs)); // [2, 4, 6, 8, 10]

//ex. 22

function nombresPairs(valeurs) {
  let result = valeurs.filter((item) => item % 2 == 0);
  return result;
}

console.log("Nombres pairs:", nombresPairs(valeurs)); // [2, 4]

//ex.23

const valeurs1 = [1, 2, 3];
const valeurs2 = [4, 5, 6];

function fusionnerTableaux(valeurs1, valeurs2) {
  let valeurs3 = [...valeurs1, ...valeurs2];
  return valeurs3;
}

console.log("Tableau fusionné:", fusionnerTableaux(valeurs1, valeurs2));
// [1, 2, 3, 4, 5, 6]

//ex.24

const elements = ["a", "b", "a", "c", "b", "a"];

function compterElements(elements) {
  return elements.reduce((acc, element) => {
    if (!acc[element]) acc[element] = 0;
    acc[element]++;
    return acc;
  }, {});
  //return elements.reduce((acc, element) => {}, {});
}

console.log("Nombre de chaque élément:", compterElements(elements));
// { a: 3, b: 2, c: 1 }

//ex.25
const produits = [
  { nom: "Chaise", prix: 25 },
  { nom: "Table", prix: 50 },
  { nom: "Lampe", prix: 15 },
  { nom: "Tapis", prix: 30 },
];

function produitsChers(produits) {
  return produits.filter((item) => item.prix > 20).map((item) => item.nom);
}

console.log("Produits > 20€:", produitsChers(produits));
// ["Chaise", "Table", "Tapis"]

//10/03/26

//ex.24-28 Promesses

//ex.24
// async function appelAPI() {
//   return new Promise((resultat) => {
//     setTimeout(() => {
//       resultat({ status: "succès", data: "Données reçues" });
//     }, 2000);
//   });
// }

// appelAPI.then((resultat) => {
//   console.log("Résultat:", resultat);
// });

//Re-écrire l'appel de la fonction de l'exercice précédent en utilisant await au lieu de .then().

// let resultat = await appelAPI();
// console.log("Résultat:", resultat);

//ex.26 Récupérer la première page de perdu.com

// async function appelerPerduDotCom() {
//   try {
//     const response = await fetch("https://www.perdu.com");
//     const data = await response.text();
//     return { error: 200, data };
//   } catch (error) {
//     return { error: 400, message: "Une erreur est survenue" };
//   }
// }

// let response = await appelerPerduDotCom();
// if (response.error != 200) {
//   console.log(response.message, response.error);
// } else {
//   console.log(response.data, response.error);
// }

//ex.27 : import/export

// import { addition } from "./maths.js";
// console.log(addition(3, 4));

// import callApi from "./call-api.js";

// let res = await callApi("https://www.perdu.com");
// console.log(res);

//Exercice 28 : Vérifier une majorité

let estMajeur = (age) => {
  if (age >= 18) {
    return "true";
  } else return "false";
};

console.log("estMajeur(20):", estMajeur(20)); // true
console.log("estMajeur(16):", estMajeur(16)); // false

//Exercice 29 : Compter les voyelles

let compterVoyelles = (mot) => {
  let count = 0;
  let voyelles = ["a", "e", "i", "o", "u", "y"];
  let letters = mot.split("");
  letters.forEach((i) => {
    if (voyelles.includes(i)) count++;
  });
  return count;
};

console.log("compterVoyelles('javascript'):", compterVoyelles("javascript")); // 3

//Exercice 30 : Inverser une chaine

let inverserChaine = (text) => {
  let mot = "";
  let letters = text.split("");
  letters.reverse();
  return (mot = letters.join(""));
};

console.log("inverserChaine('soleil'):", inverserChaine("soleil"));

//Exercice 31 : Filtrer les notes valides

let notesValides = (notes) => {
  return notes.filter((e) => e > 0 && e < 20);
};

console.log(
  "notesValides([12, -1, 19, 25, 8]):",
  notesValides([12, -1, 19, 25, 8]),
); // [12, 19, 8]

//Exercice 32 : Moyenne d'un tableau

let moyenne = (arr) => {
  console.log(arr);
  if (arr.length == 0) {
    return "Tableau vide";
  }
  return arr.reduce((acc, e) => e / arr.length);
};

console.log("moyenne([10, 15, 20]):", moyenne([10, 15, 20])); // 15
console.log("moyenne([]):", moyenne([])); // 0

//Exercice 33 : Trouver un doublon

let aUnDoublon = (a) => {
  let count = {};
  let dup = false;
  let index = a.length;
  for (let i = 0; i < a.length; i++) {
    if (count[a[i]] && i < index) {
      index = i;
      dup = true;
    } else {
      count[a[i]] = 1;
    }
  }
  return dup;
};

console.log("aUnDoublon([1, 2, 3, 2]):", aUnDoublon([1, 2, 3, 2])); // true
console.log("aUnDoublon([1, 2, 3]):", aUnDoublon([1, 2, 3])); // false

//Objet utilisateur

let creerUtilisateur = (nom, email) => {
  return { nom: nom, email: email, actif: true };
};

console.log(
  "creerUtilisateur('Alice', 'alice@mail.com'):",
  creerUtilisateur("Alice", "alice@mail.com"),
);
// { nom: "Alice", email: "alice@mail.com", actif: true }

//Exercice 35 (!!!) : Mise a jour d'objet

let mettreAJourVille = (objet) => {
  let copy = objet;
  let ville = "Lyon";
  return (copy = { ...objet, ville });
};

const p1 = { nom: "Bob", age: 28 };
const p2 = mettreAJourVille(p1, "Lyon");
console.log("p1:", p1); // { nom: "Bob", age: 28 }
console.log("p2:", p2); // { nom: "Bob", age: 28, ville: "Lyon" }

//Exercice 36 : Trier des objets

let trierParAge = (sorted) => {
  return sorted.toSorted((a, b) => a.age - b.age);
};

console.log("trierParAge(personnes):", trierParAge(personnes));
// [{ nom: "Bob", age: 25 }, { nom: "Alice", age: 31 }, { nom: "Charlie", age: 35 }]

//Exercice 37 : Groupement par categorie
const products = [
  { nom: "Pomme", categorie: "fruits" },
  { nom: "Carotte", categorie: "legumes" },
  { nom: "Banane", categorie: "fruits" },
];

let grouperParCategorie = (arr) => {
  let groups = {};

  for (let item of arr) {
    if (!groups[item.categorie]) {
      groups[item.categorie] = []; //groups.fruit = []
    }
    groups[item.categorie].push(item); //groups.fruit [{ nom: "Pomme", categorie: "fruits" }]
  }

  return groups;
};

console.log("grouperParCategorie(produits):", grouperParCategorie(products));
// {>
//   fruits: [{ nom: "Pomme", categorie: "fruits" }, { nom: "Banane", categorie: "fruits" }],
//   legumes: [{ nom: "Carotte", categorie: "legumes" }]
// }

//Exercice 40 : Lire du JSON distant
//Ecrire une fonction recupererTodo(id) qui appelle:

async function recupererTodo(id) {
  try {
    let response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
    );
    if (!response.ok) {
      return { error: "Impossible de recuperer la todo", data: null };
    }
    let data = await response.json();
    return { error: null, data };
  } catch (error) {
    console.error("Error : " + error);
    return { error, data: null };
  }
}

let result = await recupererTodo(5);
if (result.data === null) {
  console.log(result);
} else {
  console.log(result);
}

//Exercice 41 : Module utilitaire
import { estImpair, estPair, APP_NAME } from "./utils2.js";

console.log("APP_NAME:", APP_NAME); // "Controle JS"
console.log("estPair(4):", estPair(4)); // true
console.log("estImpair(7):", estImpair(7)); // true

//Exercice 42 : Default export
import { formatNom } from "./format.js";

console.log(formatNom("aLICE")); // "Alice"

//Exercice 43 : Mini pipeline de traitement
const utilisateurs = [
  { nom: "Alice", actif: true },
  { nom: "Bob", actif: false },
  { nom: "Charlie", actif: true },
];
import { traiterUtilisateurs } from "./traitment.js";
import { ForeignKeyConstraintError } from "sequelize";
console.log(traiterUtilisateurs(utilisateurs));

//Exercice 44 : Compter les mots

//Ecrire une fonction `compterMots(texte)` qui retourne le nombre de mots d'une chaine de caractères. On considère que les mots sont séparés par des espaces. Voir la méthode `str.trim()`.

function compterMots(str) {
  return str.trim().split(/\s+/).length;
}

console.log("compterMots('Hello world'):", compterMots("Hello world")); // 2
console.log(
  "compterMots('   Espaces   multiples  '):",
  compterMots("   Espaces   multiples  "),
); // 2

//Exercice 45 : Vérifier un palindrome

function estPalindrome(text) {
  let mot = "";
  let letters = text.split("");
  letters.reverse();
  mot = letters.join("");
  if (mot.toLowerCase() === text.toLowerCase()) {
    return true;
  }
  return false;
}

console.log("estPalindrome('radar'):", estPalindrome("radar")); // true
console.log("estPalindrome('Anna'):", estPalindrome("Anna")); // true
console.log("estPalindrome('Hello'):", estPalindrome("Hello")); // false

//Exercices 46 - 53

// Exercice 46 : Majuscule à chaque mot
// Ecrire une fonction capitaliser(texte) qui met la première lettre de chaque mot en majuscule.

let capitaliser = (str) => {
  let mots = str.split(" ");
  return mots
    .map((item) => item.slice(0, 1).toUpperCase() + item.slice(1))
    .join(" ");
};

console.log("capitaliser('hello world'):", capitaliser("hello world")); // "Hello World"
console.log(
  "capitaliser('bonjour tout le monde'):",
  capitaliser("bonjour tout le monde"),
); // "Bonjour Tout Le Monde"

//Exercice 47 : FizzBuzz
// Ecrire une fonction fizzBuzz(n) qui retourne un tableau de 1 à n où :

function fizzBuzz(number) {
  let arrFizzBuzz = [];
  for (let index = 1; index <= number; index++) {
    if (index % 3 === 0 && index % 5 === 0) {
      arrFizzBuzz.push("FizzBuzz");
    } else if (index % 5 === 0) {
      arrFizzBuzz.push("Buzz");
    } else if (index % 3 === 0) {
      arrFizzBuzz.push("Fizz");
    } else {
      arrFizzBuzz.push(index);
    }
  }
  return arrFizzBuzz;
}

// les multiples de 3 sont remplacés par "Fizz"
// les multiples de 5 sont remplacés par "Buzz"
// les multiples de 3 ET 5 (c'est-à-dire les multiples de 15) sont remplacés par "FizzBuzz"
console.log("fizzBuzz(15):", fizzBuzz(15));
//[1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]

//Exercice 48 : Somme avec reduce
//Ecrire une fonction sommeTableau(nombres) qui retourne la somme de tous les éléments en utilisant .reduce().

function sommeTableau(tab) {
  if (!tab === null) {
    return tab.reduce((acc, val) => acc + val);
  } else {
    return 0;
  }
}

console.log("sommeTableau([1, 2, 3, 4, 5]):", sommeTableau([1, 2, 3, 4, 5])); // 15
console.log("sommeTableau([]):", sommeTableau([])); // 0
// Rappel de la syntaxe de .reduce() : tableau.reduce((accumulateur, element) => { ... }, valeurInitiale)

// Exercice 49 : Aplatir un tableau
// Ecrire une fonction aplatir(tableau) qui transforme un tableau de tableaux en un tableau simple. Utiliser la méthode .flat() (que l'on a pas vu dans le cours, juste essayer de faire tableau.flat()).

function aplatir(arr) {
  return arr.flat();
}

console.log("aplatir([[1, 2], [3, 4], [5]]):", aplatir([[1, 2], [3, 4], [5]]));
// [1, 2, 3, 4, 5]

// Exercice 50 : Total d'une commande
// Ecrire une fonction totalCommande(articles) qui retourne le prix total d'une commande.
//  Chaque article a une propriété prix et une propriété quantite.

const articles = [
  { nom: "Stylo", prix: 1.5, quantite: 3 },
  { nom: "Cahier", prix: 4, quantite: 2 },
  { nom: "Règle", prix: 2.5, quantite: 1 },
];

function totalCommande(articles) {
  return articles
    .map((item) => item.prix * item.quantite)
    .reduce((acc, val) => acc + val);
}

console.log("totalCommande(articles):", totalCommande(articles)); // 15

// Exercice 51 : Convertir un tableau en objet
// Ecrire une fonction tableauVersObjet(paires) qui convertit un tableau de paires [clé, valeur] en objet
//  (ne pas utiliser Object.fromEntries()).

const paires = [
  ["nom", "Alice"],
  ["age", 30],
  ["ville", "Paris"],
];

function tableauVersObjet(pairs) {
  let obj = {};
  let keys = [];
  let values = [];
  for (const element of paires) {
    keys.push(element[0]);
    values.push(element[1]);
  }

  return (obj = keys.reduce((obj, key, index) => {
    obj[key] = values[index];
    return obj;
  }, {}));
}

console.log("tableauVersObjet(paires):", tableauVersObjet(paires));
// { nom: "Alice", age: 30, ville: "Paris" }

// Exercice 52 : Recherche dans un tableau d'objets
// Ecrire une fonction rechercherParNom(personnes, nom) qui retourne l'index de la personne dont le nom correspond,
//  ou -1 si elle n'est pas trouvée. Utiliser .findIndex().

function rechercherParNom(personnes, nom) {
  return personnes.findIndex((item, nomP) => item.nom == nom);
}

console.log(
  "rechercherParNom(personnes, 'Bob'):",
  rechercherParNom(personnes, "Bob"),
); // 1
console.log(
  "rechercherParNom(personnes, 'David'):",
  rechercherParNom(personnes, "David"),
);

// Exercice 53 : Température
// Ecrire une fonction celsiusVersFahrenheit(celsius) qui convertit des degrés Celsius en Fahrenheit.
//  La formule est : F = C * 9/5 + 32. Arrondir le résultat à 1 décimale avec .toFixed(1) (attention, .toFixed() retourne une chaine de caractères, utiliser parseFloat() pour la convertir en nombre).

function celsiusVersFahrenheit(tempC) {
  let tempF = (tempC * 9) / 5 + 32;
  return parseFloat(tempF.toFixed(1));
}

console.log("celsiusVersFahrenheit(0):", celsiusVersFahrenheit(0)); // 32
console.log("celsiusVersFahrenheit(100):", celsiusVersFahrenheit(100)); // 212
console.log("celsiusVersFahrenheit(37):", celsiusVersFahrenheit(37)); // 98.6
