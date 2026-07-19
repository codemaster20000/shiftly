'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type Member = { id: string; full_name: string }

export function ShiftForm({
  orgId,
  orgMemberId,
  members,
}: {
  orgId: string
  orgMemberId: string
  members: Member[]
}) {
  const [assignedTo, setAssignedTo] = useState('')
  const [startsAt, setStartsAt] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [roleLabel, setRoleLabel] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
if (new Date(endsAt) <= new Date(startsAt)) {
  setError('End time must be after start time.')
  setLoading(false)
  return
}
    const { error } = await supabase.from('shifts').insert({
      org_id: orgId,
      assigned_to: assignedTo || null,
      starts_at: new Date(startsAt).toISOString(),
      ends_at: new Date(endsAt).toISOString(),
      role_label: roleLabel || null,
      created_by: orgMemberId,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setStartsAt('')
    setEndsAt('')
    setRoleLabel('')
    setAssignedTo('')
    setLoading(false)
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Add a shift</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Starts at</Label>
            <Input
              type="datetime-local"
              value={startsAt}
              onChange={(e) => setStartsAt(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Ends at</Label>
            <Input
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Assign to</Label>
            <select
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.full_name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Role label (optional)</Label>
            <Input
              value={roleLabel}
              onChange={(e) => setRoleLabel(e.target.value)}
              placeholder="e.g. Barista"
            />
          </div>
          {error && <p className="text-sm text-red-500 sm:col-span-2">{error}</p>}
          <Button type="submit" disabled={loading} className="sm:col-span-2">
            {loading ? 'Adding...' : 'Add shift'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}