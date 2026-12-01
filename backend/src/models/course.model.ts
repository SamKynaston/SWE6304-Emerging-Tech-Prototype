import {
  DataTypes,
  HasManyAddAssociationMixin,
  Model,
  CreationOptional,
} from "sequelize";
import { sequelize } from "../utils/start.database";
import { Course } from "@prototype/types";
import type { ModuleModel } from "./module.model";

export class CourseModel extends Model implements Course {
  declare id: CreationOptional<number>;
  declare name: string;
  declare addModule: HasManyAddAssociationMixin<ModuleModel, number>;
}

CourseModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Course",
  },
);