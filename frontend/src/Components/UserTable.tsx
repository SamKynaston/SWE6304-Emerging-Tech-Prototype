import { useState, useEffect } from "react";
import { User } from "@prototype/types";
import { getAllUsers, updateUser, forcePasswordReset, createAccountAdmin } from "../Services/Users.service";
import { DataTable } from "./DataTable";

function getErrorMessage(error: unknown): string {
    if (
        typeof error === "object"
        && error !== null
        && "message" in error
        && typeof error.message === "string"
    ) {
        return error.message;
    }

    return "Unable to load users.";
}

export function UserTable() {
    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });
    const [isLoading, setIsLoading] = useState(false);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [creating, setCreating] = useState(false);

    const [forename, setForename] = useState("");
    const [surname, setSurname] = useState("");

    const [email, setEmail] = useState("");

    useEffect(() => {
        let isCurrentRequest = true;
        setIsLoading(true);
        setLoadError(null);

        getAllUsers(page)
            .then((response) => {
                if (isCurrentRequest) {
                    setUsers(response.body);
                    setPagination(response.pagination);
                }
            })
            .catch((error: unknown) => {
                if (isCurrentRequest) {
                    setLoadError(getErrorMessage(error));
                }
            })
            .finally(() => {
                if (isCurrentRequest) {
                    setIsLoading(false);
                }
            });

        return () => {
            isCurrentRequest = false;
        };
    }, [page]);

    const refreshUsers = async () => {
        const response = await getAllUsers(page);
        setUsers(response.body);
        setPagination(response.pagination);
    };

    // Resets state when switching between entries
    const reset = () => {
        setForename("");
        setSurname("");
        setEmail("");
        setEditingId(null);
        setCreating(false);
    };

    // Saves the creation of a brand new account
    const saveCreate = async () => {
        const res = await createAccountAdmin(email, forename, surname);

        if (res) {
            await refreshUsers();
            reset();
        }
    };

    const saveUpdate = async (id: number) => {
        await updateUser(email, forename, surname, id);
        await refreshUsers();
        reset();
    };

    return (
        <>
        {loadError && <p role="alert" className="mb-3 text-red-400">{loadError}</p>}
            <DataTable
                data={users}
                isEditing={(u) => u.id === editingId}
                onAdd={() => setCreating(true)}
                pagination={pagination}
                onPageChange={setPage}
                isLoading={isLoading}
                columns={[
                    {
                        header: "id",
                        render: (u) => u.id,
                    },

                    {
                        header: "Forename",
                        render: (u) => u.forename,
                    },

                    {
                        header: "Surname",
                        render: (u) => u.surname,
                    },

                    {
                        header: "Email",
                        render: (u) => u.email,
                    },

                    {
                        header: "Birthday",
                        render: (u) => u.dob,
                    },

                    {
                        header: "canBeSignedInto",
                        render: (u) => u.can_be_signed_into,
                    },

                    {
                        header: "mustResetPassword",
                        render: (u) => u.must_reset_password,
                    }
                ]}
            />
        </>
    );
}

