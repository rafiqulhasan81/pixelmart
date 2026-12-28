
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    label: "Overview",
    href: "/dashboard/seller",
  },
  {
    label: "My Products",
    href: "/dashboard/seller/products",
  },
  {
    label: "Add Product",
    href: "/dashboard/seller/products/add",
  },
  {
    label: "Orders",
    href: "/dashboard/seller/orders",
  },
  {
    label: "Earnings",
    href: "/dashboard/seller/earnings",
  },
  {
    label: "Profile",
    href: "/dashboard/seller/profile",
  },
];

export default function SellerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full rounded-xl border border-border bg-card p-4 lg:w-64">
      <h2 className="mb-6 px-3 text-xl font-bold">
        Seller Panel
      </h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-primary text-white"
                  : "text-foreground hover:bg-background"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-border pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-primary transition hover:bg-primary/10"
        >
          <span aria-hidden="true">←</span>
          Back to Home
        </Link>
      </div>
    </aside>
  );
}
