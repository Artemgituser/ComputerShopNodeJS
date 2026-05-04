import Type from "../models/Type.js";
import { app } from "../initApp.js";

function initRoutesApiTypes(app) {
  app.get("/api/types", async (req, res) => {
    const types = await Type.findAll();
    res.json(types);
  });
  // GET /api/types/:id
  app.get("/api/types/:id", async (req, res) => {
    const types = await Type.findByPk(req.params.id);
    if (!types) {
      return res.status(404).json({ message: "Type non trouvé" });
    }
    res.json(types);
  });
  // POST /api/types
  app.post("/api/types", async (req, res) => {
    const type = await Type.create(req.body);
    res.json(type);
  });

  // PUT /api/types/:id
  app.put("/api/types/:id", async (req, res) => {
    const type = await Type.findByPk(req.params.id);
    if (!type) {
      return res.status(404).json({ message: "Type non trouvé" });
    }
    await type.update(req.body);
    res.json(type);
  });

  // DELETE /api/types/:id
  app.delete("/api/types/:id", async (req, res) => {
    const type = await Type.findByPk(req.params.id);
    if (!type) {
      return res.status(404).json({ message: "Type non trouvé" });
    }
    await type.destroy();
    res.json({ message: "Type supprimé" });
  });
}
export { initRoutesApiTypes };
