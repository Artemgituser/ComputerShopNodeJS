import User from "../models/User.js";
import { app } from "../initApp.js";
import { v4 as uuidv4 } from "uuid";

function initRoutesApiUsers(app) {
  // GET /api/users
  app.get("/api/users", async (req, res) => {
    const users = await User.findAll();
    res.json(users);
  });
  // GET /api/users/:id
  app.get("/api/users/:id", async (req, res) => {
    const users = await User.findByPk(req.params.id);

    if (!users) {
      return res.status(404).json({ message: "Utilitateur non trouvé" });
    }
    res.json(users);
  });
  // POST /api/users
  app.post("/api/users", async (req, res) => {
    const user = await User.create(req.body);
    const { username, password } = user;
    res.json(user);
  });

  //POST / api / signin;
  app.post("/api/signin", async (req, res) => {
    const { username, password } = req.body;
    try {
      const user = await User.findOne({ username });
      if (!User)
        return res.status(404).json({ error: "Password or Username incorect" });

      const isMatch = await User.findOne({ password });
      if (!User)
        return res.status(404).json({ error: "Password or Username incorect" });

      // const isMatch = await bcrypt.compare(password, user.password);
      // if (!isMatch)
      //   return res.status(401).json({ error: "Invalid credentials" });

      const token = uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
      user.token = token;
      await user.save();
      res.json({ token });
    } catch (error) {
      res.status(500).json({ error: "Server error" });
    }
  });

  // PUT /api/users/:id
  app.put("/api/users/:id", async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Utilitateur non trouvé" });
    }
    await user.update(req.body);
    res.json(user);
  });

  // DELETE /api/users/:id
  app.delete("/api/users/:id", async (req, res) => {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Utilitateur non trouvé" });
    }
    await user.destroy();
    res.json({ message: "Utilitateur supprimé" });
  });
}
export { initRoutesApiUsers };
