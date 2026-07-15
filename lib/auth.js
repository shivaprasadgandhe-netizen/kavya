import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { getDb } from '@/lib/mongodb'

const providers = []

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  )
}

providers.push(
  CredentialsProvider({
    name: 'Email',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      const db = await getDb()
      const email = (credentials?.email || '').toLowerCase().trim()
      const password = credentials?.password || ''
      if (!email || !password) return null
      const user = await db.collection('users').findOne({ email })
      if (!user || !user.passwordHash) return null
      const ok = await bcrypt.compare(password, user.passwordHash)
      if (!ok) return null
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image || null,
        role: user.role || 'user',
      }
    },
  })
)

export const authOptions = {
  providers,
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      try {
        const db = await getDb()
        const email = (user.email || '').toLowerCase()
        if (!email) return true
        const existing = await db.collection('users').findOne({ email })
        if (!existing) {
          const count = await db.collection('users').countDocuments()
          const newUser = {
            id: uuidv4(),
            email,
            name: user.name || email.split('@')[0],
            image: user.image || null,
            role: count === 0 ? 'admin' : 'user',
            provider: account?.provider || 'credentials',
            createdAt: new Date(),
            lastLoginAt: new Date(),
          }
          await db.collection('users').insertOne(newUser)
        } else {
          await db.collection('users').updateOne(
            { email },
            { $set: { lastLoginAt: new Date(), image: user.image || existing.image } }
          )
        }
      } catch (e) {
        console.error('signIn callback error', e)
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id
        token.role = user.role
      }
      if (token?.email && !token.role) {
        try {
          const db = await getDb()
          const u = await db.collection('users').findOne({ email: token.email.toLowerCase() })
          if (u) {
            token.uid = u.id
            token.role = u.role || 'user'
          }
        } catch (e) {}
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.uid
        session.user.role = token.role || 'user'
      }
      return session
    },
  },
}
