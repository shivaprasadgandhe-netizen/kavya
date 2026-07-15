import { getDb } from '@/lib/mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.headers.set('Access-Control-Allow-Credentials', 'true')
  return res
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 200 }))
}

async function requireAdmin() {
  const session = await getServerSession(authOptions)
  if (!session?.user) return { error: 'unauthorized', status: 401 }
  if (session.user.role !== 'admin') return { error: 'forbidden', status: 403 }
  return { session }
}

async function handle(request, { params }) {
  const { path = [] } = await params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await getDb()

    // health
    if ((route === '/' || route === '/root') && method === 'GET') {
      return cors(NextResponse.json({ message: 'Kavya Labs API online', ts: new Date() }))
    }

    // ------------------- REGISTER -------------------
    if (route === '/register' && method === 'POST') {
      const body = await request.json()
      const email = (body.email || '').toLowerCase().trim()
      const password = body.password || ''
      const name = (body.name || '').trim() || email.split('@')[0]
      if (!email || !password || password.length < 6) {
        return cors(NextResponse.json({ error: 'Email and password (min 6 chars) required' }, { status: 400 }))
      }
      const existing = await db.collection('users').findOne({ email })
      if (existing) {
        return cors(NextResponse.json({ error: 'User already exists' }, { status: 409 }))
      }
      const passwordHash = await bcrypt.hash(password, 10)
      const count = await db.collection('users').countDocuments()
      const user = {
        id: uuidv4(),
        email,
        name,
        passwordHash,
        role: count === 0 ? 'admin' : 'user',
        provider: 'credentials',
        createdAt: new Date(),
        lastLoginAt: null,
      }
      await db.collection('users').insertOne(user)
      return cors(NextResponse.json({
        id: user.id, email: user.email, name: user.name, role: user.role,
      }))
    }

    // ------------------- TRACK VISIT -------------------
    if (route === '/track' && method === 'POST') {
      const body = await request.json().catch(() => ({}))
      const event = {
        id: uuidv4(),
        type: body.type || 'page_view',
        page: body.page || '/',
        ref: body.ref || null,
        ua: request.headers.get('user-agent') || null,
        createdAt: new Date(),
      }
      await db.collection('events').insertOne(event)
      return cors(NextResponse.json({ ok: true }))
    }

    // ------------------- ADMIN: LIST USERS -------------------
    if (route === '/admin/users' && method === 'GET') {
      const auth = await requireAdmin()
      if (auth.error) return cors(NextResponse.json({ error: auth.error }, { status: auth.status }))
      const users = await db.collection('users').find({}).sort({ createdAt: -1 }).limit(500).toArray()
      const clean = users.map(({ _id, passwordHash, ...u }) => u)
      return cors(NextResponse.json(clean))
    }

    // ------------------- ADMIN: UPDATE USER ROLE -------------------
    if (route.startsWith('/admin/users/') && route.endsWith('/role') && method === 'PUT') {
      const auth = await requireAdmin()
      if (auth.error) return cors(NextResponse.json({ error: auth.error }, { status: auth.status }))
      const id = route.split('/')[3]
      const body = await request.json()
      const newRole = body.role === 'admin' ? 'admin' : 'user'
      await db.collection('users').updateOne({ id }, { $set: { role: newRole } })
      return cors(NextResponse.json({ ok: true, id, role: newRole }))
    }

    // ------------------- ADMIN: DELETE USER -------------------
    if (route.startsWith('/admin/users/') && method === 'DELETE') {
      const auth = await requireAdmin()
      if (auth.error) return cors(NextResponse.json({ error: auth.error }, { status: auth.status }))
      const id = route.split('/')[3]
      if (id === auth.session.user.id) {
        return cors(NextResponse.json({ error: 'Cannot delete yourself' }, { status: 400 }))
      }
      await db.collection('users').deleteOne({ id })
      return cors(NextResponse.json({ ok: true, id }))
    }

    // ------------------- ADMIN: ANALYTICS -------------------
    if (route === '/admin/analytics' && method === 'GET') {
      const auth = await requireAdmin()
      if (auth.error) return cors(NextResponse.json({ error: auth.error }, { status: auth.status }))

      const now = new Date()
      const days = 7
      const start = new Date(now.getTime() - (days - 1) * 24 * 60 * 60 * 1000)
      start.setHours(0, 0, 0, 0)

      const [totalUsers, adminUsers, totalEvents, weekEvents, weekUsers] = await Promise.all([
        db.collection('users').countDocuments(),
        db.collection('users').countDocuments({ role: 'admin' }),
        db.collection('events').countDocuments(),
        db.collection('events').find({ createdAt: { $gte: start } }).toArray(),
        db.collection('users').find({ createdAt: { $gte: start } }).toArray(),
      ])

      // group per day
      const perDay = {}
      for (let i = 0; i < days; i++) {
        const d = new Date(start.getTime() + i * 24 * 60 * 60 * 1000)
        const key = d.toISOString().slice(0, 10)
        perDay[key] = { date: key, visits: 0, signups: 0 }
      }
      weekEvents.forEach((e) => {
        const key = new Date(e.createdAt).toISOString().slice(0, 10)
        if (perDay[key]) perDay[key].visits += 1
      })
      weekUsers.forEach((u) => {
        const key = new Date(u.createdAt).toISOString().slice(0, 10)
        if (perDay[key]) perDay[key].signups += 1
      })

      // provider breakdown
      const providerAgg = await db.collection('users').aggregate([
        { $group: { _id: '$provider', count: { $sum: 1 } } },
      ]).toArray()
      const providers = providerAgg.map((p) => ({ name: p._id || 'unknown', value: p.count }))

      return cors(NextResponse.json({
        totals: { users: totalUsers, admins: adminUsers, events: totalEvents },
        series: Object.values(perDay),
        providers,
      }))
    }

    return cors(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (e) {
    console.error('API Error:', e)
    return cors(NextResponse.json({ error: 'Internal server error', detail: e.message }, { status: 500 }))
  }
}

export const GET = handle
export const POST = handle
export const PUT = handle
export const DELETE = handle
export const PATCH = handle
