'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import Navbar from '@/components/Navbar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend, BarChart, Bar,
} from 'recharts'
import { Users, ShieldCheck, Activity, TrendingUp, Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react'

const COLORS = ['#d946ef', '#6366f1', '#ec4899', '#8b5cf6', '#22d3ee']

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [users, setUsers] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login?callbackUrl=/admin')
    } else if (status === 'authenticated' && session.user?.role !== 'admin') {
      router.replace('/dashboard')
    }
  }, [status, session, router])

  const fetchAll = async () => {
    try {
      const [u, a] = await Promise.all([
        fetch('/api/admin/users').then((r) => r.json()),
        fetch('/api/admin/analytics').then((r) => r.json()),
      ])
      if (Array.isArray(u)) setUsers(u)
      if (a && a.totals) setAnalytics(a)
    } catch (e) {
      toast.error('Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (status === 'authenticated' && session.user?.role === 'admin') fetchAll()
  }, [status, session])

  const changeRole = async (id, role) => {
    const res = await fetch(`/api/admin/users/${id}/role`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    })
    if (res.ok) {
      toast.success(`Role updated to ${role}`)
      fetchAll()
    } else toast.error('Failed to update role')
  }

  const deleteUser = async (id) => {
    if (!confirm('Delete this user? This cannot be undone.')) return
    const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' })
    if (res.ok) {
      toast.success('User deleted')
      fetchAll()
    } else {
      const d = await res.json()
      toast.error(d.error || 'Failed to delete')
    }
  }

  if (status !== 'authenticated' || session.user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0a0613] text-white grid place-items-center">
        <div className="animate-pulse text-white/60">Loading…</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0613] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(600px circle at 20% 10%, rgba(217,70,239,0.15), transparent 50%), radial-gradient(800px circle at 80% 70%, rgba(99,102,241,0.15), transparent 50%)' }} />
      <Navbar />
      <main className="relative container mx-auto px-4 py-10">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-fuchsia-400" />
              <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
            </div>
            <p className="text-white/60 mt-1">Kavya Labs · internal ops · Week 3</p>
          </div>
        </div>

        {/* KPIs */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Total users', value: analytics?.totals.users ?? '—', color: 'from-fuchsia-500 to-pink-500' },
            { icon: ShieldCheck, label: 'Admins', value: analytics?.totals.admins ?? '—', color: 'from-indigo-500 to-blue-500' },
            { icon: Activity, label: 'Events', value: analytics?.totals.events ?? '—', color: 'from-pink-500 to-rose-500' },
            { icon: TrendingUp, label: 'Signups (7d)', value: (analytics?.series || []).reduce((s, d) => s + d.signups, 0), color: 'from-violet-500 to-purple-500' },
          ].map((k) => (
            <Card key={k.label} className="border-white/10 bg-white/[0.04]">
              <CardContent className="p-5">
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr ${k.color}`}>
                  <k.icon className="h-4 w-4 text-white" />
                </div>
                <div className="mt-3 text-2xl font-bold">{k.value}</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{k.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-white/10 bg-white/[0.04]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Activity · Last 7 days</h3>
                <Badge variant="outline" className="border-white/20 text-white/70">Live</Badge>
              </div>
              <div className="h-72 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics?.series || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="date" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                    <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} allowDecimals={false} />
                    <Tooltip contentStyle={{ background: '#1a0b2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} />
                    <Line type="monotone" dataKey="visits" stroke="#d946ef" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="signups" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/[0.04]">
            <CardContent className="p-6">
              <h3 className="font-semibold">Sign-in provider</h3>
              <div className="h-72 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={analytics?.providers || []} dataKey="value" nameKey="name" outerRadius={80} innerRadius={45} paddingAngle={4}>
                      {(analytics?.providers || []).map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1a0b2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} />
                    <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users table */}
        <Card className="mt-8 border-white/10 bg-white/[0.04]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Users · {users.length}</h3>
              <Badge variant="outline" className="border-white/20 text-white/70">Manage</Badge>
            </div>
            <div className="mt-4 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead className="text-white/60">Name</TableHead>
                    <TableHead className="text-white/60">Email</TableHead>
                    <TableHead className="text-white/60">Provider</TableHead>
                    <TableHead className="text-white/60">Role</TableHead>
                    <TableHead className="text-white/60">Joined</TableHead>
                    <TableHead className="text-white/60 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading && (
                    <TableRow className="border-white/10"><TableCell colSpan={6} className="text-center text-white/50 py-8">Loading…</TableCell></TableRow>
                  )}
                  {!loading && users.length === 0 && (
                    <TableRow className="border-white/10"><TableCell colSpan={6} className="text-center text-white/50 py-8">No users yet.</TableCell></TableRow>
                  )}
                  {users.map((u) => (
                    <TableRow key={u.id} className="border-white/10">
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell className="text-white/70">{u.email}</TableCell>
                      <TableCell><Badge variant="outline" className="border-white/15 text-white/70 capitalize">{u.provider || 'credentials'}</Badge></TableCell>
                      <TableCell>
                        <Badge className={u.role === 'admin' ? 'bg-fuchsia-500/20 text-fuchsia-200 border border-fuchsia-500/40' : 'bg-white/10 text-white/70'}>
                          {u.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-white/60 text-sm">{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          {u.role === 'admin' ? (
                            <Button size="sm" variant="ghost" onClick={() => changeRole(u.id, 'user')} disabled={u.id === session.user.id}>
                              <ArrowDownCircle className="h-4 w-4 mr-1" /> Demote
                            </Button>
                          ) : (
                            <Button size="sm" variant="ghost" onClick={() => changeRole(u.id, 'admin')}>
                              <ArrowUpCircle className="h-4 w-4 mr-1" /> Promote
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-500/10" onClick={() => deleteUser(u.id)} disabled={u.id === session.user.id}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
