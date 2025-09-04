import AuthProtection from "@/components/AuthProtection";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProtection requiredRole="admin">{children}</AuthProtection>;
}
