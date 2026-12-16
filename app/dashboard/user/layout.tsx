import UserDashboardShell from '@/components/mosala/dashboard/UserDashboardShell'

export default function DashboardUserLayout({ children }: { children: React.ReactNode }) {
  return <UserDashboardShell>{children}</UserDashboardShell>
}
