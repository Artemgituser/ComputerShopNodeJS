export function formatNom(str) {
  let lower = str.toLowerCase();
  return lower.slice(0, 1).toUpperCase() + lower.slice(1);
}
