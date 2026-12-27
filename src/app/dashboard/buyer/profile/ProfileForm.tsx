
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { API_URL, authFetch } from "@/lib/api";

interface ProfileFormProps {
  phone?: string;
  city?: string;
  address?: string;
}

export default function ProfileForm({
  phone: initialPhone = "",
  city: initialCity = "",
  address: initialAddress = "",
}: ProfileFormProps) {
  const [phone, setPhone] = useState(initialPhone);
  const [city, setCity] = useState(initialCity);
  const [address, setAddress] = useState(initialAddress);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!phone.trim() || !city.trim() || !address.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await authFetch(
        `${API_URL}/api/admin/users/me`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone,
            city,
            address,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      toast.success("Your profile has been updated successfully.");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-semibold"
        >
          Phone Number
        </label>

        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your phone number"
          maxLength={30}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <div>
        <label
          htmlFor="city"
          className="mb-2 block text-sm font-semibold"
        >
          City
        </label>

        <input
          id="city"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter your city"
          maxLength={100}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <div>
        <label
          htmlFor="address"
          className="mb-2 block text-sm font-semibold"
        >
          Address
        </label>

        <textarea
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your full address"
          rows={3}
          maxLength={300}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-indigo-700 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
