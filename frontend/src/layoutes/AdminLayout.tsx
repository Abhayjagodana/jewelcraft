// layouts/AdminLayout.tsx
import AdminHeader from "../Component/Header/AdminHeader";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="flex-1 lg:ml-64">
        <div>{children}</div>
      </main>
    </div>
  );
}
