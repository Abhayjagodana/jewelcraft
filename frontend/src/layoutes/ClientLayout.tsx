// layouts/ClientLayout.tsx
import ClientHeader from "../Component/Header/ClientHeader";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ClientHeader />
      <main style={{ padding: 20 }}>{children}</main>
    </>
  );
}
