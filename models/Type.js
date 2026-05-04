import { sequelize } from "../db.js";
import { Sequelize, DataTypes } from "sequelize";

const Type = sequelize.define("Type", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
});

export default Type;
