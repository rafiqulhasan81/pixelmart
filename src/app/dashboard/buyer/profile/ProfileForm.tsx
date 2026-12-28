
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { API_URL, authFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface ProfileFormProps {
  name?: string;
  image?: string | null;
  phone?: string;
  city?: string;
  address?: string;
}

export default function ProfileForm({
  name = "",
  image: initialImage = "",
  phone: initialPhone = "",
  city: initialCity = "",
  address: initialAddress = "",
}: ProfileFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarUrl, setAvatarUrl] = useState(initialImage || "");
  const [previewUrl, setPreviewUrl] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [phone, setPhone] = useState(initialPhone);
  const [city, setCity] = useState(initialCity);
  const [address, setAddress] = useState(initialAddress);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAvatarUrl(initialImage || "");
  }, [initialImage]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const resetAvatarSelection = () => {
    setAvatarFile(null);
    setPreviewUrl("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAvatarChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      toast.error("Only JPG, PNG and WebP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("Profile picture must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }

    setAvatarFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleAvatarUpload = async () => {
    if (!avatarFile) {
      toast.error("Please choose a profile picture first.");
      return;
    }

    try {
      setUploadingAvatar(true);

      const formData = new FormData();
      formData.append("avatar", avatarFile);

      const response = await authFetch(
        `${API_URL}/api/admin/users/me/avatar`,
        {
          method: "PATCH",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.image) {
        throw new Error(
          data.message || "Profile picture upload failed."
        );
      }

      setAvatarUrl(data.image);
      resetAvatarSelection();

      // Sync the Better Auth session so Navbar / DashboardTopbar show the
      // new picture immediately without logging out.
      try {
        await authClient.updateUser({ image: data.image });
      } catch (syncError) {
        console.error("Session avatar sync failed:", syncError);
      }

      router.refresh();
      toast.success("Profile picture updated successfully.");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setUploadingAvatar(false);
    }
  };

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

  const displayedAvatar = previewUrl || avatarUrl;

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {/* Profile Picture */}
      <div className="rounded-xl border border-border bg-background p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-indigo-100 bg-indigo-50 text-3xl font-bold text-indigo-700">
            {displayedAvatar ? (
              <img
                src={displayedAvatar}
                alt={name || "Profile picture"}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{(name || "U").charAt(0).toUpperCase()}</span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Profile Picture
            </p>

            <p className="mt-1 text-xs leading-5 text-foreground/60">
              JPG, PNG or WebP · Max 5 MB. Your picture appears in the
              navbar and on your public cards.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                id="avatar"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarChange}
                className="sr-only"
              />

              <label
                htmlFor="avatar"
                className="cursor-pointer rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
              >
                Choose Image
              </label>

              {avatarFile && (
                <button
                  type="button"
                  onClick={handleAvatarUpload}
                  disabled={uploadingAvatar}
                  className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {uploadingAvatar ? "Uploading..." : "Upload Picture"}
                </button>
              )}

              {avatarFile && !uploadingAvatar && (
                <button
                  type="button"
                  onClick={resetAvatarSelection}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/60 transition hover:text-foreground"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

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
