import { getOrgMember } from '@/lib/supabase/get-org-member'
import { createClient } from '@/lib/supabase/server'
import { SwapActions } from './swap-actions'

export default async function SwapsPage() {
  const member = await getOrgMember()
  if (!member) return null

  const supabase = await createClient()

  const { data: myShifts } = await supabase
    .from('shifts')
    .select('id, starts_at, ends_at, role_label')
    .eq('org_id', member.org_id)
    .eq('assigned_to', member.id)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at', { ascending: true })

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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');
        .shiftly-font-display { font-family: 'Space Grotesk', sans-serif; }
        .shiftly-font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div>
        <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">
          Trade a shift
        </p>
        <h1 className="shiftly-font-display mt-1 text-2xl font-semibold text-[#F1EFE7]">
          Shift Swaps
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#F1EFE7]/60">
          Request a swap on your own shifts, or claim one someone else has
          opened up.
        </p>
      </div>

      {myShifts && myShifts.length > 0 && (
        <div>
          <p className="shiftly-font-mono mb-3 text-xs uppercase tracking-[0.15em] text-[#8FA396]">
            Your upcoming shifts
          </p>
          <div className="grid gap-3">
            {myShifts.map((shift) => (
              <div
                key={shift.id}
                className="flex items-center justify-between rounded-lg border border-[#F1EFE7]/10 bg-[#26332C] p-4"
              >
                <div>
                  <p className="shiftly-font-mono text-sm font-medium text-[#F1EFE7]">
                    {new Date(shift.starts_at).toLocaleString([], {
                      weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                    {' → '}
                    {new Date(shift.ends_at).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  {shift.role_label && (
                    <p className="mt-1 text-sm text-[#8FA396]">{shift.role_label}</p>
                  )}
                </div>
                <SwapActions type="request" shiftId={shift.id} orgMemberId={member.id} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="shiftly-font-mono mb-3 text-xs uppercase tracking-[0.15em] text-[#8FA396]">
          All swap requests
        </p>
        <div className="grid gap-3">
          {swaps?.length === 0 && (
            <div className="rounded-lg border border-dashed border-[#F1EFE7]/15 bg-[#26332C] p-8 text-center">
              <p className="text-sm text-[#8FA396]">No swap requests yet.</p>
            </div>
          )}
          {swaps?.map((swap) => {
            const shift = swap.shifts as any
            const requester = swap.requested_by_member as any
            const claimer = swap.claimed_by_member as any

            const statusColor =
              swap.status === 'open'
                ? 'text-[#E8604C] bg-[#E8604C]/15'
                : swap.status === 'approved'
                ? 'text-[#8FA396] bg-[#8FA396]/15'
                : 'text-[#F2B134] bg-[#F2B134]/15'

            return (
              <div
                key={swap.id}
                className="rounded-lg border border-[#F1EFE7]/10 bg-[#26332C] p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="shiftly-font-mono text-sm font-medium text-[#F1EFE7]">
                      {shift && new Date(shift.starts_at).toLocaleString([], {
                        weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                      {shift && ' → '}
                      {shift && new Date(shift.ends_at).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <p className="mt-1 text-sm text-[#8FA396]">
                      Requested by {requester?.full_name}
                      {claimer && ` · Claimed by ${claimer.full_name}`}
                    </p>
                    <span className={`shiftly-font-mono mt-2 inline-block rounded px-2 py-0.5 text-[10px] uppercase tracking-wide ${statusColor}`}>
                      {swap.status}
                    </span>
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