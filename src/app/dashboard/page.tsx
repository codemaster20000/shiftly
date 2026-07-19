import { getOrgMember } from '@/lib/supabase/get-org-member'
import { createClient } from '@/lib/supabase/server'
import { ShiftForm } from './shift-form'

export default async function SchedulePage() {
  const member = await getOrgMember()
  if (!member) return null

  const supabase = await createClient()

  const { data: shifts } = await supabase
    .from('shifts')
    .select('id, starts_at, ends_at, role_label, notes, assigned_to, org_members!shifts_assigned_to_fkey(full_name)')
    .eq('org_id', member.org_id)
    .order('starts_at', { ascending: true })

  const { data: members } = await supabase
    .from('org_members')
    .select('id, full_name')
    .eq('org_id', member.org_id)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Schedule</h1>
      </div>

      {member.role === 'manager' && (
        <ShiftForm orgId={member.org_id} orgMemberId={member.id} members={members ?? []} />
      )}

      <div className="grid gap-3">
        {shifts?.length === 0 && (
          <p className="text-sm text-muted-foreground">No shifts scheduled yet.</p>
        )}
        {shifts?.map((shift) => (
          <div key={shift.id} className="rounded-lg border bg-background p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {new Date(shift.starts_at).toLocaleString([], {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                  {' → '}
                  {new Date(shift.ends_at).toLocaleString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {(shift.org_members as any)?.full_name ?? 'Unassigned'}
                  {shift.role_label ? ` · ${shift.role_label}` : ''}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}