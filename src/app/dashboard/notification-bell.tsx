'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
type Notification = {
  id: string
  message: string
  read: boolean
  created_at: string
}

export function NotificationBell({ orgMemberId }: { orgMemberId: string }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const supabase = createClient()

  async function load() {
    const { data } = await supabase
      .from('notifications')
      .select('id, message, read, created_at')
      .eq('org_member_id', orgMemberId)
      .order('created_at', { ascending: false })
      .limit(20)
    setNotifications(data ?? [])
  }

  useEffect(() => {
    load()

    const channel = supabase
      .channel('notifications-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'notifications', filter: `org_member_id=eq.${orgMemberId}` },
        () => load()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [orgMemberId])

  const unreadCount = notifications.filter((n) => !n.read).length

  async function markAllRead() {
    await supabase.from('notifications').update({ read: true }).eq('org_member_id', orgMemberId).eq('read', false)
    load()
  }

  return (
    <DropdownMenu onOpenChange={(open) => open && unreadCount > 0 && markAllRead()}>
      <DropdownMenuTrigger className="relative inline-flex h-9 items-center justify-center rounded-md border bg-background px-3 text-sm shadow-sm hover:bg-accent">
        🔔
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
            {unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>
     <DropdownMenuContent align="end" className="w-72">
        <div className="px-2 py-1.5 text-sm font-medium border-b mb-1">Notifications</div>
        {notifications.length === 0 && (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">No notifications yet.</p>
        )}
        {notifications.map((n) => (
          <DropdownMenuItem key={n.id} className="whitespace-normal text-sm">
            {n.message}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}