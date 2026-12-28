
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

function NavbarContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role?.toLowerCase();

  // Let the server-side /dashboard route pick the dashboard from the latest
  // database role, so promoted sellers don't get stuck on cached buyer links.
  const dashboardLink = role ? "/dashboard" : null;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore", href: "/explore" },
    { name: "AI Picks", href: "/recommendations" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // Dashboard pages will not show the regular Navbar.
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      setProfileOpen(false);
      toast.success("Logged out successfully.");
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="42"
            height="42"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="PixelMart logo"
          >
            <defs>
              <linearGradient
                id="logoGradient"
                x1="8"
                y1="8"
                x2="40"
                y2="40"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#312E81" />
              </linearGradient>
            </defs>

            <rect x="2" y="18" width="6" height="6" rx="1" fill="#7C3AED" />
            <rect x="9" y="11" width="5" height="5" rx="1" fill="#312E81" />
            <rect x="10" y="26" width="4" height="4" rx="1" fill="#7C3AED" />

            <path d="M15 17H41L43 42H13L15 17Z" fill="url(#logoGradient)" />

            <path
              d="M21 18V13C21 8.5 23.5 6 28 6C32.5 6 35 8.5 35 13V18"
              stroke="#7C3AED"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M23 34V23H29C32 23 34 25 34 28C34 31 32 33 29 33H23"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="text-2xl font-bold tracking-tight text-primary">
            Pixel<span className="text-accent">Mart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 font-medium transition-colors ${
                  isActive
                    ? "text-primary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md p-2 text-primary md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Authentication / Profile */}
        <div className="relative hidden items-center gap-4 md:flex">
          {isPending ? null : user && dashboardLink ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-border px-4 py-2 font-medium text-primary hover:bg-muted"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "Profile picture"}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                )}

                <span>{user.name || "My Profile"}</span>
                <span>⌄</span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-52 rounded-xl border border-border bg-card p-2 shadow-xl">
                  <div className="border-b border-border px-3 py-2">
                    <p className="font-semibold text-foreground">
                      {user.name}
                    </p>
                    <p className="text-xs capitalize text-muted-foreground">
                      {role} Account
                    </p>
                  </div>

                  <Link
                    href={dashboardLink}
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                  >
                    My Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 hover:bg-muted"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : !isPending ? (
            <>
              <Link
                href="/login"
                className="font-medium text-primary transition-colors hover:text-accent"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-primary px-5 py-2.5 font-medium text-white transition-colors hover:bg-accent"
              >
                Sign Up
              </Link>
            </>
          ) : null}
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute left-0 top-full w-full border-b border-border bg-card p-6 shadow-lg md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium ${
                    pathname === link.href
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {user && dashboardLink ? (
                <>
                  <Link
                    href={dashboardLink}
                    onClick={() => setIsOpen(false)}
                    className="font-medium text-primary"
                  >
                    My Profile / Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-left font-medium text-red-500"
                  >
                    Logout
                  </button>
                </>
              ) : !isPending ? (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>

                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    Sign Up
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-[73px] w-full border-b border-border bg-card/95" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
