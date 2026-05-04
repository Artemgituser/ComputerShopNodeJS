import Invoice from "../models/Invoice.js";
import InvoiceLine from "../models/InvoiceLine.js";
import { app } from "../initApp.js";
import { authMiddleware } from "../middlewares/authmidlleware.js";

function initRoutesApiInvoices(app) {
  // GET /api/invoices
  app.get("/api/invoices", authMiddleware, async (req, res) => {
    const invoices = await Invoice.findAll({
      include: [
        {
          model: InvoiceLine,
          as: "lines",
        },
      ],
    });
    res.json(invoices);
  });
  // GET /api/invoice/:id
  app.get("/api/invoices/:id", authMiddleware, async (req, res) => {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: ["lines"],
    });

    if (!invoice) {
      return res.status(404).json({ message: "Invoice non trouvé" });
    }
    res.json(invoice);
  });
  // POST /api/invoice
  app.post("/api/invoices", async (req, res) => {
    console.log(Invoice);
    const invoice = await Invoice.create(req.body, {
      include: [
        {
          model: InvoiceLine,
          as: "lines",
        },
      ],
    });
    res.json(invoice);
  });

  // PUT /api/invoices/:id
  // app.put("/api/invoices/:id", async (req, res) => {
  //   const invoice = await Invoice.findByPk(req.params.id);
  //   if (!invoice) {
  //     return res.status(404).json({ message: "Invoice non trouvé" });
  //   }
  //   await invoice.update(req.body);
  //   res.json(invoice);
  // });
  app.put("/api/invoices/:id", async (req, res) => {
    const invoice = await Invoice.findByPk(req.params.id);
    invoice.update(req.body);
    const invoiceslines = await InvoiceLine.findAll({
      where: {
        invoiceId: req.params.id,
      },
    });
    let linesIdUpdatedOrInserted = [];
    for (const line of req.body.lines) {
      if (line.id) {
        await InvoiceLine.update(line, { where: { id: line.id } });
        linesIdUpdatedOrInserted.push(line.id);
      } else {
        line.invoiceId = invoice.id;
        const lineCreated = await InvoiceLine.create(line);
        linesIdUpdatedOrInserted.push(lineCreated.id);
      }
    }
    for (let { id } of invoiceslines) {
      if (!linesIdUpdatedOrInserted.includes(id)) {
        await InvoiceLine.destroy({ where: { id } });
      }
    }
    res.json(invoice);
  });

  // DELETE /api/invoices/:id
  app.delete("/api/invoices/:id", async (req, res) => {
    const invoice = await Invoice.findByPk(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice non trouvé" });
    }

    await InvoiceLine.destroy({
      where: { invoiceId: invoice.id },
    });
    await invoice.destroy();
    res.status(200).json({ message: "Invoice supprimé" });
  });
}
export { initRoutesApiInvoices };
