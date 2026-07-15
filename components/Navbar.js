'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Sparkles, LogOut, ShieldCheck } from 'lucide-react'

export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500 to-indigo-500 blur-md opacity-70 group-hover:opacity-100 transition" />
            <div className="relative h-8 w-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-indigo-500 grid place-items-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-bold tracking-tight">Kavya Labs</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Bengaluru · AI</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#products" className="hover:text-foreground transition">Products</a>
          <a href="#team" className="hover:text-foreground transition">Team</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          {status === 'loading' ? (
            <div className="h-8 w-20 rounded bg-white/5 animate-pulse" />
          ) : session ? (
            <>
              {session.user?.role === 'admin' && (
                <Link href="/admin">
                  <Button size="sm" variant="secondary" className="gap-1">
                    <ShieldCheck className="h-4 w-4" /> Admin
                  </Button>
                </Link>
              )}
              <Link href="/dashboard" className="hidden sm:block">
                <Button size="sm" variant="ghost">Dashboard</Button>
              </Link>
              <Button size="sm" variant="outline" onClick={() => signOut({ callbackUrl: '/' })} className="gap-1">
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <Link href="/login"><Button size="sm" variant="ghost">Sign in</Button></Link>
              <Link href="/signup">
                <Button size="sm" className="bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:opacity-90">
                  Get started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
