'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Rocket, BookOpen, Zap } from 'lucide-react'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login?callbackUrl=/dashboard')
  }, [status, router])

  if (status !== 'authenticated') {
    return (
      <div className="min-h-screen bg-[#0a0613] text-white grid place-items-center">
        <div className="animate-pulse text-white/60">Loading…</div>
      </div>
    )
  }

  const u = session.user

  return (
    <div className="min-h-screen bg-[#0a0613] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(600px circle at 20% 10%, rgba(217,70,239,0.15), transparent 50%), radial-gradient(800px circle at 80% 70%, rgba(99,102,241,0.15), transparent 50%)' }} />
      <Navbar />
      <main className="relative container mx-auto px-4 py-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Namaste, {u.name?.split(' ')[0] || 'builder'} 👋</h1>
            <p className="text-white/60 mt-1">Signed in as {u.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={u.role === 'admin' ? 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-500/40' : 'bg-white/10 text-white/70'}>
              {u.role === 'admin' ? 'Admin' : 'User'}
            </Badge>
            {u.role === 'admin' && (
              <Link href="/admin">
                <Button size="sm" className="bg-gradient-to-r from-fuchsia-500 to-indigo-500"><ShieldCheck className="h-4 w-4 mr-1" /> Admin dashboard</Button>
              </Link>
            )}
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            { icon: Rocket, title: 'Quickstart', desc: 'Ship your first Kavya API call in under 60 seconds.' },
            { icon: BookOpen, title: 'Docs', desc: 'Learn about models, agents, and RAG pipelines.' },
            { icon: Zap, title: 'Playground', desc: 'Prompt our LLMs live, no code required.' },
          ].map((c) => (
            <Card key={c.title} className="border-white/10 bg-white/[0.04] hover:bg-white/[0.07] transition">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-fuchsia-500/20 to-indigo-500/20 border border-white/10 grid place-items-center">
                  <c.icon className="h-5 w-5 text-fuchsia-300" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{c.title}</h3>
                <p className="text-sm text-white/60 mt-1">{c.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Card className="border-white/10 bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold">Your API key</h2>
              <p className="text-white/60 mt-1">Use this to authenticate calls to the Kavya Labs API.</p>
              <div className="mt-4 flex items-center gap-2">
                <code className="flex-1 px-4 py-3 rounded-lg bg-black/40 border border-white/10 font-mono text-fuchsia-300 text-sm truncate">
                  klab_live_{(u.id || '').replace(/-/g, '').slice(0, 24)}
                </code>
                <Button variant="outline" className="border-white/20 bg-white/5">Copy</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
