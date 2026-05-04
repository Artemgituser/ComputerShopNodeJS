import { sequelize } from "../db.js";
import { Sequelize, DataTypes } from "sequelize";

const Customer = sequelize.define("Customer", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  name: {
    type: DataTypes.STRING(35),
    allowNull: false,
    defaultValue: "",
  },
  email: {
    type: DataTypes.STRING(320),
    allowNull: false,
  },
  adress: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  city: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  zip: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING(15),
    allowNull: false,
  },
});
export default Customer;
//    - `id` : clé primaire
//     - `name` : nom du client
//     - `email` : email du client
//     - `address` : adresse du client
//     - `city` : ville du client
//     - `zip` : code postal du client
//     - `phone` : téléphone du client
