
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const adminMenuItems = [
  {
    name: "Overview",
    href: "/dashboard/admin",
  },
  {
    name: "Manage Users",
    href: "/dashboard/admin/users",
  },
  {
    name: "Seller Applications",
    href: "/dashboard/admin/seller-applications",
  },
  {
    name: "Product Approvals",
    href: "/dashboard/admin/product-approvals",
  },
  {
    name: "Manage Products",
    href: "/dashboard/admin/products",
  },
  {
    name: "Orders",
    href: "/dashboard/admin/orders",
  },
  {
    name: "Payments & Commission",
    href: "/dashboard/admin/payments",
  },
  {
    name: "Reviews",
    href: "/dashboard/admin/reviews",
  },
  {
    name: "Profile",
    href: "/dashboard/admin/profile",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 rounded-xl border border-border bg-card p-4 lg:w-64">
      <h2 className="mb-4 px-3 text-lg font-bold text-foreground">
        Admin Panel
      </h2>

      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {adminMenuItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard/admin" &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-primary text-white"
                  : "text-foreground/70 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {item.name}
            </Link>
          );
        })}

        <Link
          href="/"
          className="shrink-0 rounded-lg border border-primary/20 px-3 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/10 lg:mt-4"
        >
          ← Back to Home
        </Link>
      </nav>
    </aside>
  );
}
