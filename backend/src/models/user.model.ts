import {
  BelongsToManyAddAssociationMixin,
  BelongsToManyRemoveAssociationMixin,
  BelongsToSetAssociationMixin,
  CreationOptional,
  DataTypes,
  ForeignKey,
  Model,
} from "sequelize";
import { sequelize } from "../utils/start.database";
import { User } from "@prototype/types";
import { RoleModel } from "./role.model";
import type { CourseModel } from "./course.model";
import { hashPassword } from "../utils/password";

export class UserModel extends Model implements User {
  declare id: CreationOptional<number>;
  declare email: string;
  declare forename: string;
  declare surname: string;
  declare password: string;
  declare must_reset_password: boolean;
  declare can_be_signed_into: boolean;
  declare dob: Date;
  declare role: RoleModel;
  declare setRole: BelongsToSetAssociationMixin<RoleModel, number>;
  declare addCourse: BelongsToManyAddAssociationMixin<CourseModel, number>;
  declare removeCourse: BelongsToManyRemoveAssociationMixin<CourseModel, number>;
}

UserModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    forename: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    surname: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    dob: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    must_reset_password: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    can_be_signed_into: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },

  {
    sequelize,
    modelName: "User",

    hooks: {
      beforeCreate: async (user: UserModel) => {
        if (user.password) {
          user.password = await hashPassword(user.password);
        }
      },
      
      beforeUpdate: async (user: UserModel) => {
        if (user.changed("password")) {
          user.password = await hashPassword(user.password);
        }
      },
    },
  },
)