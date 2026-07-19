'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function OnboardingPage() {
  const [mode, setMode] = useState<'create' | 'join'>('create')
  const [orgName, setOrgName] = useState('')
  const [joinOrgId, setJoinOrgId] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // Redirect to login if not authenticated
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
    })
  }, [])

  async function handleCreateOrg(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) {
      router.push('/login')
      return
    }

    // 1. Create the organization
    const { data: org, error: orgError } = await supabase
      .from('organizations')
      .insert({ name: orgName })
      .select()
      .single()

    if (orgError || !org) {
      setError(orgError?.message ?? 'Failed to create organization')
      setLoading(false)
      return
    }

    // 2. Add current user as manager
    const { error: memberError } = await supabase.from('org_members').insert({
      org_id: org.id,
      user_id: userData.user.id,
      role: 'manager',
      full_name: fullName,
    })

    if (memberError) {
      setError(memberError.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  async function handleJoinOrg(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) {
      router.push('/login')
      return
    }

    const { error: memberError } = await supabase.from('org_members').insert({
      org_id: joinOrgId,
      user_id: userData.user.id,
      role: 'staff',
      full_name: fullName,
    })

    if (memberError) {
      setError('Could not join. Check the organization ID and try again.')
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{mode === 'create' ? 'Create your organization' : 'Join an organization'}</CardTitle>
          <CardDescription>
            {mode === 'create'
              ? "Set up your team's workspace on Shiftly."
              : 'Enter the organization ID your manager shared with you.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={mode === 'create' ? handleCreateOrg : handleJoinOrg} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Your full name</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            {mode === 'create' ? (
              <div className="space-y-2">
                <Label htmlFor="orgName">Organization name</Label>
                <Input
                  id="orgName"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Riverside Cafe"
                  required
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="joinOrgId">Organization ID</Label>
                <Input
                  id="joinOrgId"
                  value={joinOrgId}
                  onChange={(e) => setJoinOrgId(e.target.value)}
                  placeholder="Paste the org ID here"
                  required
                />
              </div>
            )}

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'create' ? 'Create organization' : 'Join organization'}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {mode === 'create' ? 'Joining an existing team? ' : 'Starting a new team? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'create' ? 'join' : 'create')}
              className="underline underline-offset-4"
            >
              {mode === 'create' ? 'Join instead' : 'Create instead'}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}