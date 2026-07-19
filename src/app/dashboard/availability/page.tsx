import { getOrgMember } from '@/lib/supabase/get-org-member'
import { createClient } from '@/lib/supabase/server'
import { AvailabilityForm } from './availability-form'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default async function AvailabilityPage() {
  const member = await getOrgMember()
  if (!member) return null

  const supabase = await createClient()

  const { data: availability } = await supabase
    .from('availability')
    .select('id, day_of_week, start_time, end_time')
    .eq('org_member_id', member.id)
    .order('day_of_week', { ascending: true })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">My Availability</h1>
      <p className="text-sm text-muted-foreground">
        Set the days and times you're generally available to work. Your manager will see this when building the schedule.
      </p>

      <AvailabilityForm orgMemberId={member.id} />

      <div className="grid gap-3">
        {availability?.length === 0 && (
          <p className="text-sm text-muted-foreground">No availability set yet.</p>
        )}
        {availability?.map((a) => (
          <div key={a.id} className="rounded-lg border bg-background p-4">
            <p className="font-medium">{DAYS[a.day_of_week]}</p>
            <p className="text-sm text-muted-foreground">
              {a.start_time} – {a.end_time}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}