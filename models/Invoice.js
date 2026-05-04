import { sequelize } from "../db.js";
import { Sequelize, DataTypes } from "sequelize";

const Invoice = sequelize.define("Invoice", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  total: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});
export default Invoice;
// - Créer un modèle `Invoice` avec les champs suivants :
//     - `id` : clé primaire
//     - `date` : date de la facture
//     - `customerId` : clé étrangère vers le client
//     - `total` : total de la facture
