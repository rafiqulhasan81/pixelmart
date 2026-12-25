
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";

function NavbarContent() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore", href: "/explore" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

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

            <path
              d="M15 17H41L43 42H13L15 17Z"
              fill="url(#logoGradient)"
            />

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

        {/* Desktop Navigation Links */}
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

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="absolute left-0 top-full w-full border-b border-border bg-card p-6 shadow-lg md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`font-medium transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="ml-2 text-primary">●</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Authentication Buttons */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-md p-2 text-primary md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? "✕" : "☰"}
          </button>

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
        </div>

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
