import '../styles/global.css'
import type { AppProps } from 'next/app.js';

export default function App({ Component, pageProps }: AppProps) {
  return <Component  {...pageProps} />;
}
