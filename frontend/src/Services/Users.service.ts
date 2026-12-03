import { User } from "@prototype/types";
import { apiFetch, handleResponse } from "../Utilities/Fetch.utilities";

export type PaginationMetadata = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type PaginatedResponse<T> = {
    success: boolean;
    body: T[];
    pagination: PaginationMetadata;
};

// Calls the API to update a user's email or username
export async function updateUser(email: string, forename: string, surname: string, id: number, dob?: string): Promise<boolean> {
    const data = await handleResponse<{ success: boolean, body: User }>(
        await apiFetch(`v1/users/${id}`, {
            method: "PUT",
            body: JSON.stringify({ 
                email: email, 
                forename: forename, 
                surname: surname,
                dob: dob,
            }),
        })
    )

    return data.success
}

// Calls the API to log a user out
export async function logout(): Promise<boolean> {    
    const data = await handleResponse<{ success: boolean }>(
        await apiFetch(`v1/users/logout`, {
            method: "POST",
        })
    );

    return data.success
}

// Calls the API to get one page of users
export async function getAllUsers(page = 1, limit = 10): Promise<PaginatedResponse<User>> {
    const res = await apiFetch(`v1/users?page=${page}&limit=${limit}`);
    return await handleResponse<PaginatedResponse<User>>(res);
}

// Calls the API to authenticate a user
export async function login(email: string, password: string): Promise<boolean> {
    const data = await handleResponse<{ success: boolean, message: string }>(
        await apiFetch(`v1/users/authenticate`, {
            method: "POST",
            body: JSON.stringify({ email, password }),
        })
    );

    return data.success
}

// Calls the API to submit a user password reset, using a token if provided
export async function resetPassword(id: number, oldPassword: string, newPassword: string, token: string | undefined | null): Promise<boolean> {
    if (token) {
        const data = await handleResponse<{ success: boolean }>(
            await apiFetch(`v1/users/${id}/reset-password/token`, {
                method: "POST",
                body: JSON.stringify({ oldPassword, newPassword, token }),
            })
        );

        return data.success
    } else {
        const data = await handleResponse<{ success: boolean }>(
            await apiFetch(`v1/users/${id}/reset-password`, {
                method: "POST",
                body: JSON.stringify({ oldPassword, newPassword }),
            })
        );

        return data.success
    }
}

// Calls the API to force a password reset on an account
export async function forcePasswordReset(id: number): Promise<boolean> {
    const data = await handleResponse<{ success: boolean }>(
        await apiFetch(`v1/users/${id}/admin-reset-password`, {
            method: "POST",
        })
    );

    return data.success
}

// Calls the API to request a password reset from an account
export async function requestPasswordReset(): Promise<{ success: boolean, token: string, message: string }> {
    const data = await handleResponse<{ success: boolean, token: string, message: string }>(
        await apiFetch(`v1/users/request-password-reset`, {
            method: "POST",
        })
    );

    return data
}

// Calls the API to create a new user account
export async function signup(email: string, forename: string, surname: string, password: string, dob: string): Promise<boolean> {
    const data = await handleResponse<{ success: boolean }>(
        await apiFetch(`v1/users`, {
            method: "POST",
            body: JSON.stringify({ 
                email: email, 
                forename: forename, 
                surname: surname,
                password: password,
                dob: dob,
            }),
        })
    );

    return data.success; 
}

// Calls the API to force the creation of a new user account via the CRUD table.
export async function createAccountAdmin(email: string, forename: string, surname: string): Promise<boolean> {
    const data = await handleResponse<{ success: boolean }>(
        await apiFetch(`v1/users/create-account`, {
            method: "POST",
            body: JSON.stringify({ 
                email: email, 
                forename: forename,
                surname: surname,
            }),
        })
    );

    return data.success;
}