import { router, publicProcedure } from '../trpc'
import { TRPCError } from '@trpc/server'
import { z } from 'zod'
import { eq, or } from 'drizzle-orm'
import { db } from '../../db/db'
import { usersTable } from '../../db/schema'

const registerInput = z.object({
  name: z.string().min(3, 'Name must have at least 3 characters'),
  userName: z.string().min(3).max(20),
  email: z.string().email(),
})

export const userRouter = router({
  register: publicProcedure
    .input(registerInput)
    .mutation(async ({ input, ctx }) => {
      const { name, userName, email } = input

      const [existingUser] = await db
        .select()
        .from(usersTable)
        .where(
          or(eq(usersTable.email, email), eq(usersTable.username, userName))
        )
        .limit(1)

      if (existingUser?.email === email) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'Email already in use',
        })
      }

      if (existingUser?.username === userName) {
        throw new TRPCError({
          code: 'CONFLICT',
          message: 'Username already in use',
        })
      }

      const [createdUser] = await db
        .insert(usersTable)
        .values({
          name,
          email,
          username: userName,
        })
        .returning({
          id: usersTable.id,
          name: usersTable.name,
          email: usersTable.email,
          username: usersTable.username,
        })

      return {
        ok: true,
        user: createdUser,
      }
    }),
})
