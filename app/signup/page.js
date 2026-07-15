'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Sparkles, Mail, Lock, User } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Signup failed')
        setLoading(false)
        return
      }
      // auto sign in
      const s = await signIn('credentials', { email, password, redirect: false })
      setLoading(false)
      if (s?.error) {
        toast.error('Signed up but auto-login failed. Please sign in.')
        router.push('/login')
      } else {
        toast.success(`Welcome to Kavya Labs, ${name || email}!`)
        router.push(data.role === 'admin' ? '/admin' : '/dashboard')
        router.refresh()
      }
    } catch (e) {
      setLoading(false)
      toast.error('Network error')
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0613] text-white grid place-items-center px-4 py-10">
      <div className="pointer-events-none fixed inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(600px circle at 20% 10%, rgba(217,70,239,0.15), transparent 50%), radial-gradient(800px circle at 80% 70%, rgba(99,102,241,0.15), transparent 50%)' }} />
      <div className="relative w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-indigo-500 grid place-items-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div className="font-bold text-lg">Kavya Labs</div>
        </Link>
        <Card className="border-white/10 bg-white/[0.04] backdrop-blur">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Create your account</h1>
            <p className="mt-1 text-sm text-white/60">Join the builders shipping AI for Bharat.</p>

            <Button
              type="button"
              variant="outline"
              className="mt-6 w-full border-white/20 bg-white text-black hover:bg-white/90"
              onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC04"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z" fill="#EA4335"/></svg>
              Sign up with Google
            </Button>
            <div className="my-6 flex items-center gap-3 text-xs text-white/40">
              <div className="h-px flex-1 bg-white/10" /> OR <div className="h-px flex-1 bg-white/10" />
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-white/80">Full name</Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="pl-9 bg-white/5 border-white/10 text-white" placeholder="Rohan Mehta" />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-white/80">Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9 bg-white/5 border-white/10 text-white" placeholder="you@company.com" />
                </div>
              </div>
              <div>
                <Label htmlFor="password" className="text-white/80">Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9 bg-white/5 border-white/10 text-white" placeholder="At least 6 characters" />
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:opacity-90">
                {loading ? 'Creating account…' : 'Create account'}
              </Button>
              <p className="text-[11px] text-white/40 text-center">First user automatically becomes admin.</p>
            </form>
            <p className="mt-6 text-sm text-white/60 text-center">
              Already have an account? <Link href="/login" className="text-fuchsia-300 hover:text-fuchsia-200">Sign in</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
