import InvoiceLine from "../models/InvoiceLine.js";
import { app } from "../initApp.js";
import { NotFoundError } from "../tools.js";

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
      throw new NotFoundError("Ligne non trouvé");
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
      throw new NotFoundError("Ligne non trouvé");
    }
    await invoiceline.update(req.body);
    res.json(invoiceline);
  });

  // DELETE /api/invoiceslines/:id
  app.delete("/api/invoiceslines/:id", async (req, res) => {
    const invoiceline = await InvoiceLine.findByPk(req.params.id);
    if (!invoiceline) {
      throw new NotFoundError("Ligne non trouvé");
    }
    await invoiceline.destroy();
    res.json({ message: "Ligne supprimé" });
  });
}
export { initRoutesApiInvoicesLines };
