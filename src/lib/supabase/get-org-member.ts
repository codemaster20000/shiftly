import { createClient } from '@/lib/supabase/server'

export async function getOrgMember() {
  const supabase = await createClient()

  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) return null

  const { data: member } = await supabase
    .from('org_members')
    .select('id, org_id, role, full_name, organizations(id, name)')
    .eq('user_id', userData.user.id)
    .single()

  return member
}