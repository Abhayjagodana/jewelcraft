import { Link, useLocation } from "react-router-dom";

interface SidebarItem {
  label: string;
  href: string;
}

const sidebarItems: SidebarItem[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Categories", href: "/admin/categories" },
  { label: "Users", href: "/admin/users" },
  { label: "Settings", href: "/admin/settings" },
];

export default function AdminHeader() {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen sticky top-0 hidden lg:block bg-white border-r border-gray-200 p-6">
      
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Admin Panel
      </h2>

      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;

          return (
            <Link
              key={item.href}
              to={item.href}
              className={`block px-4 py-2 rounded-md text-lg font-medium transition-colors capitalize
                ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-700 hover:bg-gray-100 hover:text-indigo-600"
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
