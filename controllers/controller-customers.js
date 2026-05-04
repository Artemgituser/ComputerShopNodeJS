import { port, app } from "../initApp.js";
import Customer from "../models/Customer.js";

function initRoutesApiCustomers(app) {
  // GET /api/customers
  app.get("/api/customers", async (req, res) => {
    const customers = await Customer.findAll();
    res.json(customers);
  });
  // GET /api/customers/:id
  app.get("/api/customers/:id", async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Client non trouvé" });
    }
    res.json(customer);
  });
  // POST /api/customers
  app.post("/api/customers", async (req, res) => {
    const customer = await Customer.create(req.body);
    res.json(customer);
  });

  // PUT /api/customers/:id
  app.put("/api/customers/:id", async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Client non trouvé" });
    }
    await customer.update(req.body);
    res.json(customer);
  });

  // DELETE /api/customers/:id
  app.delete("/api/customers/:id", async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Client non trouvé" });
    }
    await customer.destroy();
    res.json({ message: "Client supprimé" });
  });
}
export { initRoutesApiCustomers };
