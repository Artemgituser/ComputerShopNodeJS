// routes/controller-products.js
import { app } from "../initApp.js";

import Product from "../models/Product.js";
import fs from "fs-extra";
import { fileTypeFromFile } from "file-type";
import express from "express";
import { ProductDTO } from "../dtos.js";
import { BadRequestError, NotFoundError } from "../tools.js";

const rootDir = process.cwd();

function handleImageUpload(productId, base64Data) {
  if (!base64Data || !base64Data.includes(",")) return null;
  
  fs.ensureDirSync("./uploads");
  const base64Image = base64Data.split(",")[1];
  const filePath = `./uploads/${productId}`;
  fs.writeFileSync(filePath, base64Image, "base64");
  return filePath;
}

export function initRoutesApiProducts(app) {
  app.get("/api/products", async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      throw new NotFoundError("Produit non trouvé");
    }
    res.json(product);
  });

  app.get("/api/products/:id/image", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      throw new NotFoundError("Produit non trouvé");
    }
    
    const imagePath = `${rootDir}/uploads/${product.id}`;
    if (!fs.existsSync(imagePath)) {
      throw new NotFoundError("Image non trouvée sur le disque");
    }

    const mimeType = await fileTypeFromFile(imagePath);
    if (!mimeType) {
      res.sendFile(imagePath);
      return;
    }
    
    res
      .setHeader("Content-Type", mimeType.mime)
      .sendFile(imagePath);
  });

  //POST
  app.post("/api/products", async (req, res) => {
    const dto = new ProductDTO(req.body);
    if (!dto.isValid()) {
      throw new BadRequestError("Invalid product data");
    }

    const imageData = dto.image;
    // Don't save the base64 string directly in DB
    delete dto.image;
    
    const product = await Product.create(dto);
    
    if (imageData && imageData.includes("data:image")) {
      const filePath = handleImageUpload(product.id, imageData);
      if (filePath) {
        await product.update({ image: filePath });
      }
    }
    
    res.json(product);
  });

  //PUT
  app.put("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      throw new NotFoundError("Produit non trouvé");
    }

    const dto = new ProductDTO(req.body);
    if (!dto.isValid()) {
      throw new BadRequestError("Invalid product data");
    }

    if (dto.image && dto.image.includes("data:image")) {
      const filePath = handleImageUpload(product.id, dto.image);
      if (filePath) {
        dto.image = filePath;
      }
    } else {
      // Preserve existing image path if no new image is uploaded
      delete dto.image;
    }

    await product.update(dto);
    res.json(product);
  });

  //DELETE
  app.delete("/api/products/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      throw new NotFoundError("Produit non trouvé");
    }
    
    const imagePath = `./uploads/${product.id}`;
    if (fs.existsSync(imagePath)) {
      fs.removeSync(imagePath);
    }
    
    await product.destroy();
    res.json({ message: "Produit supprimé" });
  });
}
