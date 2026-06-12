// Your API logic and type export
import { healthRouter } from './routers/healthRouter'
import { userRouter } from './routers/userRouter'
import { router } from './trpc'

export const appRouter = router({
  health: healthRouter,
  user: userRouter,
})

export type AppRouter = typeof appRouter
