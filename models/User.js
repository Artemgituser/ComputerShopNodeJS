import { sequelize } from "../db.js";
import { Sequelize, DataTypes } from "sequelize";

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
    unique: true,
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("Admin", "User"),
    defaultValue: "User",
  },

  token: {
    type: DataTypes.STRING(36),
    // Or sql.uuidV1
  },
});

export default User;
