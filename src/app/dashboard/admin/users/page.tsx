
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { API_URL, authFetch } from "@/lib/api";

interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
  createdAt: string;
}

interface UsersResponse {
  success: boolean;
  message: string;
  totalUsers: number;
  users: User[];
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await authFetch(
          `${API_URL}/api/admin/users`,
          {
            credentials: "include",
          }
        );

        const data: UsersResponse = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load users.");
        }

        setUsers(data.users);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Something went wrong.";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p className="p-6">Loading users...</p>;
  }

  if (error) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <p className="mt-4 text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Manage Users
        </h1>

        <p className="mt-2 text-slate-500">
          Manage all registered users of PixelMart.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Total Registered Users</p>

        <p className="mt-2 text-3xl font-bold text-slate-900">
          {users.length}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Joined</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id || user._id}>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          (user.name || "U").charAt(0).toUpperCase()
                        )}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {user.email}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-700">
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
