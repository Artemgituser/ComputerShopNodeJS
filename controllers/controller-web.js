import { initApp, port, app } from "../initApp.js";
import Product from "../models/Product.js";
import Type from "../models/Type.js";
import User from "../models/User.js";
import validator from "validator";
function initRoutesWeb() {
  app.get("/", (req, res) => {
    res.render("home.handlebars", {
      title: "Homepage",
      layout: "main.handlebars",
      page: "home",
    });
  });

  app.get("/whoweare", (req, res) => {
    res.render("whoweare.handlebars", {
      title: "Who we are",
      layout: "main.handlebars",
      page: "whoweare",
    });
  });

  app.get("/contact", (req, res) => {
    res.render("contact.handlebars", {
      title: "Contact",
      layout: "main.handlebars",
      page: "contact",
    });
  });

  app.get("/products", async (req, res) => {
    try {
      const typeId = Number.parseInt(req.query.type, 10);
      const selectedType = Number.isFinite(typeId) ? typeId : null;

      const types = await Type.findAll({
        order: [["id", "ASC"]],
        raw: true,
      });

      const where = {};
      if (selectedType) where.typeId = selectedType;

      const products = await Product.findAll({
        where,
        include: [{ model: Type, as: "type" }],
        order: [["id", "ASC"]],
        raw: true,
      });

      res.render("products.handlebars", {
        title: "Products",
        layout: "main.handlebars",
        page: "products",
        products,
        types,
        selectedType,
      });
    } catch (err) {
      console.error(err);
      res.status(500).send("Erreur serveur");
    }
  });

  app.get("/products/:id", async (req, res) => {
    try {
      const id = Number(req.params.id);

      const productRaw = await Product.findByPk(id, {
        include: [{ model: Type, as: "type" }],
      });

      if (!productRaw) return res.status(404).send("Produit introuvable");

      const product = productRaw.get({ plain: true });

      res.render("product-details.handlebars", {
        title: "Product",
        layout: "main.handlebars",
        page: "product",
        product,
      });
    } catch (err) {
      console.error(err);
      res.status(500).send("Erreur serveur");
    }
  });

  //Formulaire

  app.post("/save-contact", function (req, res) {
    const data = {
      firstname: req.body.name,
      lastname: req.body.surname,
      email: req.body.email,
      message: req.body.message,
    };
    if (validator.isEmail(req.body.email))
      res.render("contact-submit.handlebars", {
        data,
      });
  });
}
export { initRoutesWeb };
