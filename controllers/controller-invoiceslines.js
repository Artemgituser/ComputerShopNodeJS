import InvoiceLine from "../models/InvoiceLine.js";
import { app } from "../initApp.js";

function initRoutesApiInvoicesLines(app) {
  // GET /api/invoiceslines
  app.get("/api/invoiceslines", async (req, res) => {
    const invoiceslines = await InvoiceLine.findAll();
    res.json(invoiceslines);
  });
  // GET /api/users/:id
  app.get("/api/invoiceslines/:id", async (req, res) => {
    const invoiceline = await InvoiceLine.findByPk(req.params.id);
    if (!invoiceline) {
      return res.status(404).json({ message: "Ligne non trouvé" });
    }
    res.json(invoiceline);
  });
  // POST /api/invoiceslines
  app.post("/api/invoiceslines", async (req, res) => {
    const invoiceline = await InvoiceLine.create(req.body);
    res.json(invoiceline);
  });

  // PUT /api/invoiceslines/:id
  app.put("/api/invoiceslines/:id", async (req, res) => {
    const invoiceline = await InvoiceLine.findByPk(req.params.id);
    if (!invoiceline) {
      return res.status(404).json({ message: "Ligne non trouvé" });
    }
    await invoiceline.update(req.body);
    res.json(invoiceline);
  });

  // DELETE /api/invoiceslines/:id
  app.delete("/api/invoiceslines/:id", async (req, res) => {
    const invoiceline = await InvoiceLine.findByPk(req.params.id);
    if (!invoiceline) {
      return res.status(404).json({ message: "Ligne non trouvé" });
    }
    await invoiceline.destroy();
    res.json({ message: "Ligne supprimé" });
  });
}
export { initRoutesApiInvoicesLines };
