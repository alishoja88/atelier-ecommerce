import Link from "next/link";
import { Container } from "@/components/ui";
import { ROUTES } from "@/constants";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-gray-200 bg-gray-50">
        <div className="p-6">
          <Link
            href={ROUTES.ADMIN}
            className="text-lg font-bold tracking-tight"
          >
            Admin Panel
          </Link>
        </div>
        <nav className="space-y-1 px-3">
          <Link
            href={ROUTES.ADMIN}
            className="block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Dashboard
          </Link>
          <Link
            href={ROUTES.ADMIN_PRODUCTS}
            className="block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Products
          </Link>
          <Link
            href={ROUTES.ADMIN_CATEGORIES}
            className="block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Categories
          </Link>
          <div className="my-4 border-t border-gray-200" />
          <Link
            href={ROUTES.HOME}
            className="block rounded-md px-3 py-2 text-sm font-medium text-gray-500 hover:bg-gray-200"
          >
            Back to Store
          </Link>
        </nav>
      </aside>
      <main className="flex-1 bg-white">
        <Container className="py-8">{children}</Container>
      </main>
    </div>
  );
}
