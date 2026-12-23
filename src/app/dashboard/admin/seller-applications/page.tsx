
"use client";

import { useCallback, useEffect, useState } from "react";

interface SellerApplication {
  _id: string;
  userId: string;
  name: string;
  email: string;
  experience: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

interface ApplicationsResponse {
  success: boolean;
  totalApplications: number;
  applications: SellerApplication[];
  message?: string;
}

export default function SellerApplicationsPage() {
  const [applications, setApplications] = useState<SellerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all seller applications
  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller-applications`,
        {
          credentials: "include",
        }
      );

      const data: ApplicationsResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load applications.");
      }

      setApplications(data.applications);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  // Approve or reject an application
  const handleApplicationAction = async (
    applicationId: string,
    action: "approve" | "reject"
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this application?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(applicationId);
      setError("");
      setMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller-applications/${applicationId}/${action}`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to ${action} application.`);
      }

      setMessage(
        action === "approve"
          ? "Seller application approved successfully."
          : "Seller application rejected successfully."
      );

      await fetchApplications();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setActionLoading("");
    }
  };

  const pendingCount = applications.filter(
    (application) => application.status === "pending"
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Seller Applications
          </h1>

          <p className="mt-2 text-slate-500">
            Review and manage seller applications submitted by buyers.
          </p>
        </div>

        <button
          onClick={fetchApplications}
          disabled={loading}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {loading ? "Refreshing..." : "Refresh Applications"}
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Applications</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {applications.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending Applications</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Approved Applications</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {
              applications.filter(
                (application) => application.status === "approved"
              ).length
            }
          </p>
        </div>
      </div>

      {/* Feedback Messages */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}

      {/* Applications List */}
      <div className="space-y-5">
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            Loading seller applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-slate-800">
              No Applications Found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              There are currently no seller applications.
            </p>
          </div>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {application.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {application.email}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    Applied on:{" "}
                    {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    application.status === "pending"
                      ? "bg-amber-100 text-amber-700"
                      : application.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {application.status}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Seller Experience
                  </h3>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {application.experience}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Reason for Becoming a Seller
                  </h3>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {application.reason}
                  </p>
                </div>
              </div>

              {/* Admin Actions */}
              {application.status === "pending" && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                  <button
                    onClick={() =>
                      handleApplicationAction(application._id, "approve")
                    }
                    disabled={actionLoading !== ""}
                    className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading === application._id
                      ? "Processing..."
                      : "Approve"}
                  </button>

                  <button
                    onClick={() =>
                      handleApplicationAction(application._id, "reject")
                    }
                    disabled={actionLoading !== ""}
                    className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading === application._id
                      ? "Processing..."
                      : "Reject"}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
