// Récupérer le token dans le header Authorization (req.headers.authorization)
// Si le token n'est pas présent, retourner une erreur (res.send({ error: 'Token not found' }))
// Récupérer l'utilisateur en cherchant le token
// Si l'utilisateur n'existe pas, retourner une erreur (res.send({ error: 'User not found' }))
// Ajouter l'utilisateur dans req.user
// Appeler le prochain middleware (next())
// Ajouter le middleware auth à une de vos routes, par exemple à GET /api/invoices.
import User from "../models/User.js";
async function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).send({ error: "Token not found" });
  }
  const tokenValue = token.split(" ")[1];
  const user = await User.findOne({
    where: { token: tokenValue },
  });
  if (!user) {
    console.log("User not found for token:", token);
    return res.status(401).send({ error: "User not found" });
  }

  req.user = user;
  res.json({ message: "User authenticated", user: user.username });
  next();
}
export { authMiddleware };
