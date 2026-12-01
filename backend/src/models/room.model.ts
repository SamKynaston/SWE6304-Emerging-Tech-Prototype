import { DataTypes, Model, CreationOptional } from "sequelize";
import { sequelize } from "../utils/start.database";
import { Room } from "@prototype/types";

export class RoomModel extends Model implements Room {
  declare id: CreationOptional<number>;
  declare name: string;
  declare notes: [string];
  declare capacity: number;
  declare science_lab: boolean;
  declare computer_lab: boolean;
}

RoomModel.init(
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
    notes: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    science_lab: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    computer_lab: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Room",
  },
);
