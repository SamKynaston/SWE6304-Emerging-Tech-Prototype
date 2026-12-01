import { DataTypes, Model, CreationOptional } from "sequelize";
import { sequelize } from "../utils/start.database";
import { Module } from "@prototype/types";

export class ModuleModel extends Model implements Module {
  declare id: CreationOptional<number>;
  declare name: string;
}

ModuleModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: "Module",
  },
);