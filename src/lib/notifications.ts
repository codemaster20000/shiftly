import { SupabaseClient } from '@supabase/supabase-js'

type NotificationType =
  | 'shift_assigned'
  | 'shift_changed'
  | 'swap_requested'
  | 'swap_claimed'
  | 'swap_approved'
  | 'swap_rejected'

export async function createNotification(
  supabase: SupabaseClient,
  orgMemberId: string,
  type: NotificationType,
  message: string,
  relatedShiftId?: string
) {
  const { error } = await supabase.from('notifications').insert({
    org_member_id: orgMemberId,
    type,
    message,
    related_shift_id: relatedShiftId ?? null,
  })

  if (error) {
    console.error('Notification insert failed:', error.message)
  }
}