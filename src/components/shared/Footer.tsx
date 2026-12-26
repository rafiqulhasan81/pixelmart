
import Link from "next/link";

const socialLinks = [
  { name: "Facebook", href: "" },
  { name: "Instagram", href: "" },
  { name: "X (Twitter)", href: "" },
];

export default function Footer() {
  const activeSocialLinks = socialLinks.filter(
    (social) => social.href.trim() !== "",
  );

  return (
    <footer className="w-full border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary">
              PixelMart<span className="text-accent">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-600">
              Your creative marketplace for discovering, buying,
              and selling high-quality digital products.
            </p>

            <p className="mt-5 text-sm font-medium text-foreground">
              Create. Share. Earn.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-5 font-bold text-foreground">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="/" className="transition hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/explore" className="transition hover:text-accent">
                  Explore Products
                </Link>
              </li>
              <li>
                <Link href="/creators" className="transition hover:text-accent">
                  Featured Creators
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-accent">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Creator Links */}
          <div>
            <h3 className="mb-5 font-bold text-foreground">
              For Creators
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="/become-a-seller" className="transition hover:text-accent">
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link href="/dashboard/seller" className="transition hover:text-accent">
                  Seller Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/seller/products" className="transition hover:text-accent">
                  Manage Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="mb-5 font-bold text-foreground">
              Contact & Legal
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <Link href="/contact" className="transition hover:text-accent">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-accent">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-accent">
                  Terms & Conditions
                </Link>
              </li>
            </ul>

            {activeSocialLinks.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Follow Us
                </h4>

                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  {activeSocialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-accent"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row">
          <p className="text-sm text-slate-500">
           © 2026 PixelMart. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made for creators, built for everyone.
          </p>
        </div>
      </div>
    </footer>
  );
}
