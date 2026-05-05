import User from "../models/User.js";
import { UnauthorizedError } from "../tools.js";

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new UnauthorizedError("Token not found");
  }

  const tokenValue = authHeader.split(" ")[1];
  if (!tokenValue) {
    throw new UnauthorizedError("Malformed Authorization header");
  }

  const user = await User.findOne({
    where: { token: tokenValue },
  });

  if (!user) {
    console.log("User not found for token:", tokenValue);
    throw new UnauthorizedError("User not found");
  }

  req.user = user;
  next();
}
export { authMiddleware };
