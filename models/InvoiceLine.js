import { sequelize } from "../db.js";
import { Sequelize, DataTypes } from "sequelize";

const InvoiceLine = sequelize.define("InvoiceLine", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  invoiceId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  price: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  total: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});
export default InvoiceLine;
//     - `id` : clé primaire
//     - `invoiceId` : clé étrangère vers la facture
//     - `productId` : clé étrangère vers le produit
//     - `quantity` : quantité du produit
//     - `price` : prix unitaire du produit
//     - `total` : total de la ligne
// - Ajouter les relations entre les modèles `Invoice` et `InvoiceLine`.
// - Ajouter les relations entre les modèles `Product` et `InvoiceLine`.
