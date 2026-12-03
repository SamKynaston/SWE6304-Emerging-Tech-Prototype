export const PERMISSIONS = [

    // User Permissions
    "READ_USERS", // Permission to read any or all users
    "CREATE_USERS",  // Permission to create new users
    "DELETE_USERS", // Permission to delete users
    "UPDATE_USERS", // Permission to update user accounts

    // Role Permissions
    "READ_ROLES", // Permission to read any or all roles
    "CREATE_ROLES", // Permission to create new roles
    "DELETE_ROLES", // Permission to delete roles
    "UPDATE_ROLES", // Permission to update roles

    // Course Permissions
    "READ_COURSES", // Permission to read any or all courses
    "CREATE_COURSES", // Permission to create new courses
    "DELETE_COURSES", // Permission to delete courses
    "UPDATE_COURSES", // Permission to update courses

    // Timetable Permissions
    "READ_TIMETABLES", // Permission to read any or all timetables
    "CREATE_TIMETABLES", // Permission to create new timetables
    "DELETE_TIMETABLES", // Permission to delete timetables
    "UPDATE_TIMETABLES", // Permission to update timetables

    // Ticket Permissions
    "READ_TICKETS", // Permission to read any or all tickets
    "CREATE_TICKETS", // Permission to create new tickets
    "DELETE_TICKETS", // Permission to delete tickets
    "UPDATE_TICKETS", // Permission to update tickets

    // Superuser access
    "ROOT"
]
export type PERMISSIONS_STRING = (typeof PERMISSIONS)[number];