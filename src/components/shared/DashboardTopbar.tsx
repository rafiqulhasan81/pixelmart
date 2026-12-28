
"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import LogoutButton from "@/components/shared/LogoutButton";

export default function DashboardTopbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-primary">
          Pixel<span className="text-accent">Mart</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Back to Homepage */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
              <path d="M9.5 21v-6h5v6" />
            </svg>
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Home</span>
          </Link>

          {/* User Profile Dropdown */}
          <div className="relative">
            {!isPending && user && (
              <>
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 transition hover:bg-muted"
                  aria-expanded={isOpen}
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile picture"}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-white">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                  )}

                  <span className="hidden max-w-[130px] truncate text-sm font-semibold text-foreground sm:inline">
                    {user.name || "My Profile"}
                  </span>

                  <span className="text-xs text-foreground">⌄</span>
                </button>

                {isOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                    <div className="flex items-center gap-3 border-b border-border px-4 py-4">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || "Profile picture"}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-white">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </span>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-foreground">
                          {user.name}
                        </p>
                        <p className="mt-1 truncate text-sm text-foreground/60">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="p-3">
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                      >
                        Visit Homepage
                      </Link>

                      <Link
                        href="/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="mt-1 block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                      >
                        My Dashboard
                      </Link>

                      <div className="mt-2">
                        <LogoutButton />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
