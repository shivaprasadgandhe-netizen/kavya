import { MongoClient } from 'mongodb'

let client
let db
let connecting

export async function getDb() {
  if (db) return db
  if (!connecting) {
    connecting = (async () => {
      const c = new MongoClient(process.env.MONGO_URL)
      await c.connect()
      client = c
      db = c.db(process.env.DB_NAME)
      return db
    })()
  }
  return connecting
}
