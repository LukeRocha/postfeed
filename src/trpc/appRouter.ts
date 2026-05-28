// Your API logic and type export
import { healthRouter } from './routers/healthRouter'
import { router } from './trpc'

export const appRouter = router({
  health: healthRouter.check,
})

export type AppRouter = typeof appRouter
