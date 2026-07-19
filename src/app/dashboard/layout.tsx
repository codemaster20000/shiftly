import { redirect } from 'next/navigation'
import { getOrgMember } from '@/lib/supabase/get-org-member'
import Link from 'next/link'
import { NotificationBell } from './notification-bell'
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const member = await getOrgMember()

  if (!member) {
    redirect('/onboarding')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">{(member.organizations as any)?.name}</p>
            <p className="text-xs text-muted-foreground">
              {member.full_name} · {member.role}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <nav className="flex gap-4 text-sm">
              <Link href="/dashboard" className="hover:underline">Schedule</Link>
              <Link href="/dashboard/availability" className="hover:underline">Availability</Link>
              <Link href="/dashboard/swaps" className="hover:underline">Swaps</Link>
            </nav>
            <NotificationBell orgMemberId={member.id} />
          </div>
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  )
}