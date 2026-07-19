import { getOrgMember } from '@/lib/supabase/get-org-member'
import { createClient } from '@/lib/supabase/server'
import { SwapActions } from './swap-actions'

export default async function SwapsPage() {
  const member = await getOrgMember()
  if (!member) return null

  const supabase = await createClient()

  // My upcoming shifts, so I can request a swap on one
  const { data: myShifts } = await supabase
    .from('shifts')
    .select('id, starts_at, ends_at, role_label')
    .eq('org_id', member.org_id)
    .eq('assigned_to', member.id)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at', { ascending: true })

  // All swap requests in the org
  const { data: swaps } = await supabase
    .from('swap_requests')
    .select(`
      id, status, created_at,
      shifts (id, starts_at, ends_at, role_label, assigned_to),
      requested_by_member:org_members!swap_requests_requested_by_fkey(id, full_name),
      claimed_by_member:org_members!swap_requests_claimed_by_fkey(id, full_name)
    `)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Shift Swaps</h1>
        <p className="text-sm text-muted-foreground">
          Request a swap on your own shifts, or claim one someone else has opened up.
        </p>
      </div>

      {myShifts && myShifts.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Your upcoming shifts</h2>
          <div className="grid gap-3">
            {myShifts.map((shift) => (
              <div key={shift.id} className="flex items-center justify-between rounded-lg border bg-background p-4">
                <div>
                  <p className="font-medium">
                    {new Date(shift.starts_at).toLocaleString([], {
                      weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                    {' → '}
                    {new Date(shift.ends_at).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  {shift.role_label && <p className="text-sm text-muted-foreground">{shift.role_label}</p>}
                </div>
                <SwapActions type="request" shiftId={shift.id} orgMemberId={member.id} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">All swap requests</h2>
        <div className="grid gap-3">
          {swaps?.length === 0 && <p className="text-sm text-muted-foreground">No swap requests yet.</p>}
          {swaps?.map((swap) => {
            const shift = swap.shifts as any
            const requester = swap.requested_by_member as any
            const claimer = swap.claimed_by_member as any

            return (
              <div key={swap.id} className="rounded-lg border bg-background p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {shift && new Date(shift.starts_at).toLocaleString([], {
                        weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                      {shift && ' → '}
                      {shift && new Date(shift.ends_at).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Requested by {requester?.full_name}
                      {claimer && ` · Claimed by ${claimer.full_name}`}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{swap.status}</p>
                  </div>
                  <SwapActions
                    type="respond"
                    swapId={swap.id}
                    status={swap.status}
                    orgMemberId={member.id}
                    requestedById={requester?.id}
                    isManager={member.role === 'manager'}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}