import '../../styles/global.css'
import type { AppProps } from 'next/app'
import { Roboto_Serif } from 'next/font/google'

const robotoSerif = Roboto_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={robotoSerif.className}>
      <Component {...pageProps} />
    </main>
  )
}
