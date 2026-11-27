import type { Metadata } from "next";

// next/head is ignored in the App Router, so the admin pages' noindex lives here.
export const metadata: Metadata = {
  title: "Admin | Utkarsh Sorathia",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
