import User from "../models/User.js";
import { app } from "../initApp.js";
import { v4 as uuidv4 } from "uuid";
import { NotFoundError, UnauthorizedError } from "../tools.js";

function initRoutesApiUsers(app) {
  // GET /api/users
  app.get("/api/users", async (req, res) => {
    const users = await User.findAll();
    res.json(users);
  });
  // GET /api/users/:id
  app.get("/api/users/:id", async (req, res) => {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      throw new NotFoundError("Utilitateur non trouvé");
    }
    res.json(user);
  });
  // POST /api/users
  app.post("/api/users", async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
  });

  //POST / api / signin;
  app.post("/api/signin", async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });
    if (!user) {
      throw new UnauthorizedError("Password or Username incorect");
    }

    if (user.password !== password) {
      throw new UnauthorizedError("Password or Username incorect");
    }

    const token = uuidv4();
    user.token = token;
    await user.save();
    res.json({ token });
  });

  // PUT /api/users/:id
  app.put("/api/users/:id", async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      throw new NotFoundError("Utilitateur non trouvé");
    }
    await user.update(req.body);
    res.json(user);
  });

  // DELETE /api/users/:id
  app.delete("/api/users/:id", async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      throw new NotFoundError("Utilitateur non trouvé");
    }
    await user.destroy();
    res.json({ message: "Utilitateur supprimé" });
  });
}
export { initRoutesApiUsers };
