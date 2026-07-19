import { redirect } from 'next/navigation'
import { getOrgMember } from '@/lib/supabase/get-org-member'
import { NotificationBell } from './notification-bell'
import Link from 'next/link'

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
    <div className="min-h-screen bg-[#1F2B24]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');

        .shiftly-font-display { font-family: 'Space Grotesk', sans-serif; }
        .shiftly-font-mono { font-family: 'IBM Plex Mono', monospace; }

        .shiftly-nav-link {
          position: relative;
          color: rgba(241, 239, 231, 0.6);
          transition: color 0.15s ease;
        }
        .shiftly-nav-link:hover {
          color: #F1EFE7;
        }
        .shiftly-nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 0;
          height: 2px;
          background: #F2B134;
          transition: width 0.2s ease;
        }
        .shiftly-nav-link:hover::after {
          width: 100%;
        }
      `}</style>

      <header className="border-b border-[#F1EFE7]/10 bg-[#1F2B24] px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#F2B134]" />
            <div>
              <p className="shiftly-font-display text-sm font-semibold text-[#F1EFE7]">
                {(member.organizations as any)?.name}
              </p>
              <p className="shiftly-font-mono text-xs text-[#8FA396]">
                {member.full_name} · {member.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="flex gap-6 text-sm">
              <Link href="/dashboard" className="shiftly-nav-link">
                Schedule
              </Link>
              <Link href="/dashboard/availability" className="shiftly-nav-link">
                Availability
              </Link>
              <Link href="/dashboard/swaps" className="shiftly-nav-link">
                Swaps
              </Link>
            </nav>
            <NotificationBell orgMemberId={member.id} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
    </div>
  )
}