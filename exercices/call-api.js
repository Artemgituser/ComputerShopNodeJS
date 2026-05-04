export default async function (url) {
  try {
    const response = await fetch(url);
    const data = await response.text();
    return data;
  } catch (error) {
    return "Une erreur est survenue";
  }
}
