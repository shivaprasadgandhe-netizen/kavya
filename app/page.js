'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Sparkles, Bot, Zap, ShieldCheck, Globe2, LineChart,
  ArrowRight, Github, Twitter, Linkedin, MapPin, Cpu, BrainCircuit,
} from 'lucide-react'

const features = [
  { icon: BrainCircuit, title: 'Multilingual LLMs', desc: 'State-of-the-art models fine-tuned for 22 Indian languages, from Kannada to Assamese.' },
  { icon: Bot, title: 'Agentic Workflows', desc: 'Ship autonomous agents that call tools, browse, and take actions on behalf of your users.' },
  { icon: Zap, title: 'Blazing Fast Inference', desc: 'Sub-100ms latency on our custom GPU cluster in Bengaluru & Hyderabad.' },
  { icon: ShieldCheck, title: 'India-first Compliance', desc: 'Data residency, DPDP-ready, SOC 2 Type II underway.' },
  { icon: Globe2, title: 'Global Ready', desc: 'One API, 100+ countries. Deploy in your VPC or on our managed cloud.' },
  { icon: LineChart, title: 'Real-time Analytics', desc: 'Live dashboards for tokens, users, cost, and drift — with alerts baked in.' },
]

const products = [
  { name: 'Kavya Chat', tag: 'Flagship', desc: 'A conversational AI for Bharat, deeply grounded in Indian context.' },
  { name: 'Kavya Agents', tag: 'Beta', desc: 'Build, deploy and monitor autonomous agents in minutes.' },
  { name: 'Kavya RAG', tag: 'GA', desc: 'Enterprise retrieval augmented generation over your private data.' },
]

const team = [
  { name: 'Rohan Mehta', role: 'Founder & CEO', bio: 'ex-Flipkart, IIT-B. Building AI for a billion Indians.' },
  { name: 'Ananya Iyer', role: 'CTO', bio: 'PhD in NLP, Stanford. 3 papers at NeurIPS.' },
  { name: 'Arjun Nair', role: 'Head of Research', bio: 'ex-Google Brain. Loves transformers, tea, and trekking.' },
]

export default function LandingPage() {
  useEffect(() => {
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'page_view', page: '/' }),
    }).catch(() => {})
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0613] text-white overflow-x-hidden">
      {/* subtle grid + glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(600px circle at 20% 10%, rgba(217,70,239,0.15), transparent 50%), radial-gradient(800px circle at 80% 30%, rgba(99,102,241,0.15), transparent 50%), radial-gradient(600px circle at 50% 90%, rgba(236,72,153,0.1), transparent 50%)',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <Navbar />

      {/* HERO */}
      <section className="relative container mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="border-fuchsia-500/40 text-fuchsia-300 bg-fuchsia-500/10 backdrop-blur mb-6">
            <Sparkles className="h-3 w-3 mr-1" /> Series A · $18M · Bengaluru
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent">
            AI that speaks<br />
            <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              a billion languages.
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Kavya Labs is building foundation models and agentic products, engineered in Bengaluru, tuned for Bharat, ready for the world.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:opacity-90 text-white shadow-lg shadow-fuchsia-500/30">
                Start building free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="#products">
              <Button size="lg" variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10 text-white">
                <Cpu className="mr-2 h-4 w-4" /> Explore products
              </Button>
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { k: '22', l: 'Indian languages' },
              { k: '<100ms', l: 'p95 latency' },
              { k: '500M+', l: 'Tokens / day' },
              { k: '99.9%', l: 'Uptime SLA' },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">{s.k}</div>
                <div className="text-xs uppercase tracking-widest text-white/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/10 mb-4">Platform</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Everything you need to build with AI</h2>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto">From foundation models to production-ready agents, we handle the hard parts so you can ship.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="group relative overflow-hidden border-white/10 bg-white/[0.03] backdrop-blur hover:bg-white/[0.06] transition">
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/0 via-fuchsia-500/0 to-indigo-500/0 group-hover:from-fuchsia-500/10 group-hover:to-indigo-500/10 transition" />
              <CardContent className="p-6 relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-fuchsia-500/20 to-indigo-500/20 border border-white/10 grid place-items-center mb-4">
                  <f.icon className="h-5 w-5 text-fuchsia-300" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/60">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="relative container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <Badge variant="outline" className="border-fuchsia-500/40 text-fuchsia-300 bg-fuchsia-500/10 mb-4">Products</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Built for builders</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Card key={p.name} className="border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <Badge className="bg-white/10 text-white/80 hover:bg-white/10">{p.tag}</Badge>
                </div>
                <p className="mt-3 text-white/60 text-sm">{p.desc}</p>
                <Button variant="ghost" className="mt-6 px-0 text-fuchsia-300 hover:text-fuchsia-200 hover:bg-transparent">
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="relative container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/10 mb-4">Team</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Made in Bengaluru</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((t) => (
            <Card key={t.name} className="border-white/10 bg-white/[0.03] backdrop-blur">
              <CardContent className="p-6">
                <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-fuchsia-500 to-indigo-500 grid place-items-center text-lg font-bold">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{t.name}</h3>
                <div className="text-fuchsia-300 text-sm">{t.role}</div>
                <p className="mt-2 text-sm text-white/60">{t.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative container mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20 p-10 md:p-16 text-center">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" />
          <h2 className="relative text-3xl md:text-5xl font-bold tracking-tight">Ready to build the future?</h2>
          <p className="relative mt-4 text-white/70 max-w-xl mx-auto">Join early builders shipping with Kavya Labs. Free tier, generous credits.</p>
          <div className="relative mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-white text-black hover:bg-white/90">Create account</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white/30 bg-white/5 hover:bg-white/10 text-white">Sign in</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/10 mt-10">
        <div className="container mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-indigo-500 grid place-items-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="font-bold">Kavya Labs</div>
            </div>
            <p className="mt-3 text-sm text-white/50">Foundation models & agents, made in Bengaluru for the world.</p>
            <div className="mt-4 flex items-center gap-1 text-sm text-white/50">
              <MapPin className="h-4 w-4" /> Koramangala, Bengaluru
            </div>
          </div>
          <div>
            <div className="font-semibold text-white/80 mb-3">Product</div>
            <ul className="space-y-2 text-sm text-white/50">
              <li>Kavya Chat</li><li>Kavya Agents</li><li>Kavya RAG</li><li>Pricing</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white/80 mb-3">Company</div>
            <ul className="space-y-2 text-sm text-white/50">
              <li>About</li><li>Careers</li><li>Press</li><li>Contact</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white/80 mb-3">Follow</div>
            <div className="flex gap-3">
              <a className="h-9 w-9 grid place-items-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"><Github className="h-4 w-4" /></a>
              <a className="h-9 w-9 grid place-items-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"><Twitter className="h-4 w-4" /></a>
              <a className="h-9 w-9 grid place-items-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 py-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Kavya Labs Pvt Ltd · CIN U72900KA2024PTC000001 · Made with ❤️ in Bengaluru
        </div>
      </footer>
    </div>
  )
}
