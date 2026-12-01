import { DataTypes, Model, CreationOptional } from "sequelize";
import { sequelize } from "../utils/start.database";
import { Course } from "@prototype/types";

export class CourseModel extends Model implements Course {
  declare id: CreationOptional<number>;
  declare name: string;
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