// routes/controller-products.js
import { app } from "../initApp.js";

import Product from "../models/Product.js";
import fs from "fs-extra";
import { fileTypeFromFile } from "file-type";
import express from "express";
const rootDir = process.cwd();
export function initRoutesApiProducts(app) {
  app.get("/api/products", async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }
    res.json(product);
  });

  // Rajouter la route GET /api/products/:id/image qui renverra l'image stockée dans le dossier uploads. Attention, il faut renvoyer le bon type de contenu pour que l'image soit affichée correctement.
  app.get("/api/products/:id/image", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }
    const mimeType = await fileTypeFromFile(
      `${rootDir}/uploads/product_${product.id}`,
    );
    if (!mimeType) {
      return res.status(404).json({ message: "Image non trouvée" });
    }
    res
      .setHeader("Content-Type", mimeType.mime)
      .sendFile(`${rootDir}/uploads/product_${product.id}`);
  });

  //POST

  app.post("/api/products", async (req, res) => {
    const product = await Product.create(req.body);
    res.json(product);
  });

  //PUT

  app.put("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    fs.ensureDirSync("./uploads");
    const base64Image = req.body.image.split(",")[1];
    fs.writeFileSync(`./uploads/product_${product.id}`, base64Image, "base64");
    app.use(express.json({ limit: "10mb" }));
    req.body.image = `./uploads/product_${product.id}`;

    await product.update(req.body);
    res.json(product);
  });

  //DELETE
  app.delete("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }
    await product.destroy();
    res.json({ message: "Produit supprimé" });
  });
}
