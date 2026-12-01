import { DataTypes, Model, CreationOptional } from "sequelize";
import { sequelize } from "../utils/start.database";
import { RoomAssignment } from "@prototype/types";

export class AssignmentModel extends Model implements RoomAssignment {
  declare id: CreationOptional<number>;
  declare roomId: number;
  declare moduleId: number;
  declare startTime: Date;
  declare endTime: Date;
}

AssignmentModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    roomId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    moduleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "RoomAssignment",
    tableName: "room_assignment",
  },
);