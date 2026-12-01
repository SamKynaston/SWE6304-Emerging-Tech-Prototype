import { UserModel } from "./user.model";
import { RoleModel } from "./role.model";
import { TicketModel } from "./chat.model";
import { UserTicketMessageModel } from "./chat.message.model";
import { PermissionModel } from "./permission.model";
import { AssignmentModel } from "./assignment.model";
import { RoomModel } from "./room.model";
import { ModuleModel } from "./module.model";
import { CourseModel } from "./course.model";

// User | Role relationship
UserModel.belongsTo(RoleModel, {
  foreignKey: "roleId",
  as: "role",
});

RoleModel.hasMany(UserModel, {
  foreignKey: "roleId",
  as: "users",
});

// Role | Permission relationship
PermissionModel.belongsToMany(RoleModel, {
  through: "RolePermission",
  foreignKey: "permissionId",
  otherKey: "roleId",
  as: "roles",
});

RoleModel.belongsToMany(PermissionModel, {
    through: "RolePermission",
    foreignKey: "roleId",
    otherKey: "permissionId",
    as: "permissions",
});

// Chat | User relationship
UserTicketMessageModel.belongsTo(UserModel, {
    foreignKey: "userId",
    as: "sender",
});

UserTicketMessageModel.belongsTo(TicketModel, {
    foreignKey: "ticketId",
    as: "chat",
});

UserModel.hasMany(UserTicketMessageModel, {
    foreignKey: "userId",
    as: "messages",
});

TicketModel.hasMany(UserTicketMessageModel, {
    foreignKey: "ticketId",
    as: "messages",
});

AssignmentModel.belongsTo(RoomModel, {
  foreignKey: "roomId",
  as: "room",
});

RoomModel.hasMany(AssignmentModel, {
  foreignKey: "roomId",
  as: "assignments",
});

AssignmentModel.belongsTo(ModuleModel, {
  foreignKey: "moduleId",
  as: "module",
});

ModuleModel.hasMany(AssignmentModel, {
  foreignKey: "moduleId",
  as: "assignments",
});

CourseModel.hasMany(ModuleModel, {
  foreignKey: "courseId",
  as: "modules",
});

ModuleModel.belongsTo(CourseModel, {
  foreignKey: "courseId",
  as: "course",
});

UserModel.belongsToMany(CourseModel, {
  through: "UserCourse",
  foreignKey: "userId",
  otherKey: "courseId",
  as: "courses",
});

CourseModel.belongsToMany(UserModel, {
  through: "UserCourse",
  foreignKey: "courseId",
  otherKey: "userId",
  as: "students",
});