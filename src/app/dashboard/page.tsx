import { getOrgMember } from '@/lib/supabase/get-org-member'
import { createClient } from '@/lib/supabase/server'
import { ShiftForm } from './shift-form'

export default async function SchedulePage() {
  const member = await getOrgMember()
  if (!member) return null

  const supabase = await createClient()

  const { data: shifts } = await supabase
    .from('shifts')
    .select(
      'id, starts_at, ends_at, role_label, notes, assigned_to, org_members!shifts_assigned_to_fkey(full_name)'
    )
    .eq('org_id', member.org_id)
    .order('starts_at', { ascending: true })

  const { data: members } = await supabase
    .from('org_members')
    .select('id, full_name')
    .eq('org_id', member.org_id)

  return (
    <div className="space-y-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');
        .shiftly-font-display { font-family: 'Space Grotesk', sans-serif; }
        .shiftly-font-mono { font-family: 'IBM Plex Mono', monospace; }
        .shiftly-shift-card {
          transition: transform 0.15s ease, border-color 0.15s ease;
        }
        .shiftly-shift-card:hover {
          transform: translateY(-1px);
          border-color: rgba(241, 239, 231, 0.2);
        }
      `}</style>

      <div>
        <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">
          This week
        </p>
        <h1 className="shiftly-font-display mt-1 text-2xl font-semibold text-[#F1EFE7]">
          Schedule
        </h1>
      </div>

      {member.role === 'manager' && (
        <ShiftForm
          orgId={member.org_id}
          orgMemberId={member.id}
          members={members ?? []}
        />
      )}

      <div className="grid gap-3">
        {shifts?.length === 0 && (
          <div className="rounded-lg border border-dashed border-[#F1EFE7]/15 bg-[#26332C] p-8 text-center">
            <p className="text-sm text-[#8FA396]">
              No shifts scheduled yet. Add one above to get started.
            </p>
          </div>
        )}
        {shifts?.map((shift) => {
          const isUnassigned = !shift.assigned_to
          return (
            <div
              key={shift.id}
              className="shiftly-shift-card rounded-lg border border-[#F1EFE7]/10 bg-[#26332C] p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="shiftly-font-mono text-sm font-medium text-[#F1EFE7]">
                    {new Date(shift.starts_at).toLocaleString([], {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                    <span className="mx-2 text-[#8FA396]">·</span>
                    {new Date(shift.starts_at).toLocaleString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                    {' → '}
                    {new Date(shift.ends_at).toLocaleString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="mt-1 text-sm text-[#8FA396]">
                    {(shift.org_members as any)?.full_name ?? 'Unassigned'}
                    {shift.role_label ? ` · ${shift.role_label}` : ''}
                  </p>
                </div>
                {isUnassigned && (
                  <span className="shiftly-font-mono rounded bg-[#F2B134]/15 px-2 py-1 text-[10px] uppercase tracking-wide text-[#F2B134]">
                    Unassigned
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}