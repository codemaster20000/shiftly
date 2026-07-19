'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { createNotification } from '@/lib/notifications'

export function SwapActions({
  type,
  shiftId,
  swapId,
  status,
  orgMemberId,
  requestedById,
  isManager,
}: {
  type: 'request' | 'respond'
  shiftId?: string
  swapId?: string
  status?: string
  orgMemberId: string
  requestedById?: string
  isManager?: boolean
}) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function requestSwap() {
    setLoading(true)

    const { error } = await supabase
      .from('swap_requests')
      .insert({ shift_id: shiftId, requested_by: orgMemberId })

    if (error) {
      setLoading(false)
      alert(error.message)
      return
    }

    const { data: orgMembers } = await supabase
      .from('org_members')
      .select('id')
      .neq('id', orgMemberId)

    if (orgMembers) {
      await Promise.all(
        orgMembers.map((m) =>
          createNotification(
            supabase,
            m.id,
            'swap_requested',
            'A teammate opened a shift for swap.',
            shiftId
          )
        )
      )
    }

    setLoading(false)
    router.refresh()
  }

  async function claimSwap() {
    setLoading(true)
    const { data: swap, error } = await supabase
      .from('swap_requests')
      .update({ claimed_by: orgMemberId, status: 'claimed' })
      .eq('id', swapId)
      .select('shift_id, requested_by')
      .single()

    if (!error && swap) {
      await createNotification(
        supabase,
        swap.requested_by,
        'swap_claimed',
        'Someone claimed your shift swap. Waiting on manager approval.',
        swap.shift_id
      )
    }

    setLoading(false)
    if (!error) router.refresh()
    else alert(error.message)
  }

  async function approveSwap() {
    setLoading(true)

    const { data: swap } = await supabase
      .from('swap_requests')
      .select('shift_id, claimed_by, requested_by')
      .eq('id', swapId)
      .single()

    if (!swap?.claimed_by) {
      setLoading(false)
      alert('No one has claimed this swap yet.')
      return
    }

    const { error: shiftError } = await supabase
      .from('shifts')
      .update({ assigned_to: swap.claimed_by })
      .eq('id', swap.shift_id)

    if (shiftError) {
      setLoading(false)
      alert(shiftError.message)
      return
    }

    const { error } = await supabase
      .from('swap_requests')
      .update({ status: 'approved', resolved_at: new Date().toISOString() })
      .eq('id', swapId)

    if (!error) {
      await createNotification(
        supabase,
        swap.claimed_by,
        'swap_approved',
        'Your shift swap was approved. The shift is now yours.',
        swap.shift_id
      )
      await createNotification(
        supabase,
        swap.requested_by,
        'swap_approved',
        'Your shift swap request was approved.',
        swap.shift_id
      )
    }

    setLoading(false)
    if (!error) router.refresh()
    else alert(error.message)
  }

  async function rejectSwap() {
    setLoading(true)

    const { data: swap } = await supabase
      .from('swap_requests')
      .select('shift_id, requested_by')
      .eq('id', swapId)
      .single()

    const { error } = await supabase
      .from('swap_requests')
      .update({ status: 'rejected', resolved_at: new Date().toISOString() })
      .eq('id', swapId)

    if (!error && swap) {
      await createNotification(
        supabase,
        swap.requested_by,
        'swap_rejected',
        'Your shift swap request was rejected.',
        swap.shift_id
      )
    }

    setLoading(false)
    if (!error) router.refresh()
    else alert(error.message)
  }

  if (type === 'request') {
    return (
      <Button size="sm" variant="outline" onClick={requestSwap} disabled={loading}>
        {loading ? '...' : 'Request swap'}
      </Button>
    )
  }

  if (status === 'open' && requestedById !== orgMemberId) {
    return (
      <Button size="sm" variant="outline" onClick={claimSwap} disabled={loading}>
        {loading ? '...' : 'Claim this shift'}
      </Button>
    )
  }

  if (status === 'claimed' && isManager) {
    return (
      <div className="flex gap-2">
        <Button size="sm" onClick={approveSwap} disabled={loading}>
          Approve
        </Button>
        <Button size="sm" variant="outline" onClick={rejectSwap} disabled={loading}>
          Reject
        </Button>
      </div>
    )
  }

  return null
}