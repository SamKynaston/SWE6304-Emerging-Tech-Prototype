import { UserModel } from "./user.model";
import { RoleModel } from "./role.model";
import { PermissionModel } from "./permission.model";
import { AssignmentModel } from "./assignment.model";
import { RoomModel } from "./room.model";
import { ModuleModel } from "./module.model";
import { CourseModel } from "./course.model";
import { PERMISSIONS, type PERMISSIONS_STRING } from "@prototype/types";

export async function seedSampleData() {
    const sampleUsers = await Promise.all([
        { email: "*", forename: "Internal", surname: "System", password: "2eewe", dob: Date.now(), must_reset_password: false, can_be_signed_into: false, },
        { email: "sam.kynaston@kynno.co.uk", forename: "Sam", surname: "Kynaston", password: "test", dob: Date.now(), must_reset_password: false },
        { email: "john.doe@kynno.co.uk", forename: "John", surname: "Doe", password: "test", dob: Date.now(), must_reset_password: true },
        { email: "jane.doe@kynno.co.uk", forename: "Jane", surname: "Doe", password: "test", dob: Date.now(), must_reset_password: false },
    ].map(async (user) => {
        const [instance] = await UserModel.findOrCreate({
            where: { email: user.email },
            defaults: user,
        });
        return instance;
    }));

    const samplePermissions = await Promise.all(
        PERMISSIONS.map(async (permission_string) => {
            const [instance] = await PermissionModel.findOrCreate({
                where: { permission_string },
                defaults: { permission_string },
            });

            return instance;
        }),
    );
    const permissionsByString = new Map(
        samplePermissions.map((permission) => [permission.permission_string, permission]),
    );
    const getPermission = (permission_string: PERMISSIONS_STRING) => {
        const permission = permissionsByString.get(permission_string);
        if (!permission) {
            throw new Error(`Seeded permission not found: ${permission_string}`);
        }
        return permission;
    };

    const sampleRoles = await Promise.all([
        { name: "Root"},
        { name: "User" },
    ].map(async (role) => {
        const [instance] = await RoleModel.findOrCreate({
            where: { name: role.name },
            defaults: role,
        });
        return instance;
    }));

    await sampleRoles[0].setPermissions(PERMISSIONS.map(getPermission));
    await sampleRoles[1].setPermissions([getPermission("READ_USERS")]);

    await sampleUsers[0].setRole(sampleRoles[0]);
    await sampleUsers[1].setRole(sampleRoles[0]);
    await sampleUsers[2].setRole(sampleRoles[1]);
    await sampleUsers[3].setRole(sampleRoles[1]);

    const [sampleCourse] = await CourseModel.findOrCreate({
        where: { name: "Computing" },
        defaults: { name: "Computing" }
    })

    const [sampleRoom] = await RoomModel.findOrCreate({
        where: { name: "UB-202" },
        defaults: {
            name: "University Building 2.02",
            notes: ["Nicky's room."],
            capacity: 24,
            science_lab: false,
            computer_lab: true,
        },
    });

    const [sampleModule] = await ModuleModel.findOrCreate({
        where: { name: "Programming Fundamentals" },
        defaults: { name: "Programming Fundamentals", courseId: sampleCourse.id },
    });

    await sampleCourse.addModule(sampleModule);

    const startTime = new Date("2026-12-02T09:00:00Z");

    await AssignmentModel.findOrCreate({
        where: {
            roomId: sampleRoom.id,
            moduleId: sampleModule.id,
            startTime,
        },
        defaults: {
            roomId: sampleRoom.id,
            moduleId: sampleModule.id,
            startTime,
            endTime: new Date("2026-12-02T10:00:00Z"),
        },
    });

    await sampleUsers[2].addCourse(sampleCourse);
    await sampleUsers[3].addCourse(sampleCourse);
}