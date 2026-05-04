export function traiterUtilisateurs(users) {
  let p = users
    .sort((item) => item.nom)
    .filter((item) => item.actif === true)
    .map((item) => item.nom.toUpperCase());
  return p;
}
