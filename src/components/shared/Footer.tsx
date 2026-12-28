
import Link from "next/link";

// Update these details here if PixelMart's official contact channels change.
const CONTACT_EMAIL = "support@pixelmart.com";
const CONTACT_LOCATION = "Dhaka, Bangladesh";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Products", href: "/explore" },
  { name: "AI Recommendations", href: "/recommendations" },
  { name: "Featured Creators", href: "/creators" },
  { name: "About Us", href: "/about" },
];

const creatorLinks = [
  { name: "Become a Seller", href: "/become-a-seller" },
  { name: "Seller Dashboard", href: "/dashboard/seller" },
  { name: "Manage Products", href: "/dashboard/seller/products" },
];

const legalLinks = [
  { name: "Contact Support", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/pixelmart",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[18px] w-[18px]"
        aria-hidden="true"
      >
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/pixelmart",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/pixelmart",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[17px] w-[17px]"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.16 17.52h1.833L7.084 4.126H5.117L17.084 19.77Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/pixelmart",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[18px] w-[18px]"
        aria-hidden="true"
      >
        <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.5 4.8 5.75V21h-4v-5.16c0-1.23-.02-2.81-1.79-2.81-1.8 0-2.07 1.34-2.07 2.72V21h-4V9.75Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Information */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2"
              aria-label="PixelMart home"
            >
              <svg
                width="38"
                height="38"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="footerLogoGradient"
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

                <path d="M15 17H41L43 42H13L15 17Z" fill="url(#footerLogoGradient)" />

                <path
                  d="M21 18V13C21 8.5 23.5 6 28 6C32.5 6 35 8.5 35 13V18"
                  stroke="#312E81"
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

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              Your creative marketplace for discovering, buying, and selling
              high-quality digital products — from templates and UI kits to
              graphics and e-books.
            </p>

            <p className="mt-4 text-sm font-semibold text-primary">
              Create. Share. Earn.
            </p>

            {/* Social Links */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-foreground">
                Follow Us
              </h3>

              <div className="mt-3 flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`PixelMart on ${social.name}`}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-slate-500 transition hover:border-primary hover:bg-primary hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <h3 className="mb-5 font-bold text-foreground">Explore</h3>

            <ul className="space-y-3 text-sm text-slate-600">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Creator Links */}
          <nav aria-label="For Creators" className="lg:col-span-2">
            <h3 className="mb-5 font-bold text-foreground">For Creators</h3>

            <ul className="space-y-3 text-sm text-slate-600">
              {creatorLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Legal */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="mb-5 font-bold text-foreground">
              Contact &amp; Legal
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 break-all transition hover:text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                >
                  <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>{CONTACT_LOCATION}</span>
              </li>

              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500">
            © {currentYear}{" "}
            <span className="font-semibold text-foreground">PixelMart</span>.
            All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made for creators, built for everyone.
          </p>
        </div>
      </div>
    </footer>
  );
}
