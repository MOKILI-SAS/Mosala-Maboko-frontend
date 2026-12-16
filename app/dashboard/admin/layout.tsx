import AdminDashboardShell from '@/components/mosala/dashboard/AdminDashboardShell'

export default function DashboardAdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminDashboardShell>{children}</AdminDashboardShell>
}
