import type { CreateNextContextOptions } from '@trpc/server/adapters/next'
import { db } from '../db/db'

export async function createContext({ req, res }: CreateNextContextOptions) {
  return {
    db,
    req,
    res,
    sessionUser: null,
  }
}

export type Context = Awaited<ReturnType<typeof createContext>>
