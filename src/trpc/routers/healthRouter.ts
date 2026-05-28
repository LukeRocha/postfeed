import { router, publicProcedure } from '../trpc'

export const healthRouter = router({
  check: publicProcedure.query(() => {
    return {
      ok: true,
      service: 'postfeed is on (U ˘ᴥ˘)੭',
      now: new Date().toISOString(),
    }
  }),
})
