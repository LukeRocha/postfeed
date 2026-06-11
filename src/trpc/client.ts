// tRPC client
import { createTRPCClient, httpBatchLink } from '@trpc/client'
import type { AppRouter } from './appRouter'
import { router } from './trpc'

// Pass AppRouter as a type parameter. 👇 This lets `trpc` know
// what procedures are available on the server and their input/output types.
const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000',
    }),
  ],
})
