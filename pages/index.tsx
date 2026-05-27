import { Header } from '../src/components/Header'
import { Post } from '../src/components/Post'
import { RegisterForm } from '../src/components/form/RegisterForm'
import { Footer } from '../src/components/Footer'
export default function HomePage() {
  return (
    <main className="min-h-screen h-full w-full bg-[#090315] text-[#c7d1cd]">
      <div className="mx-auto flex min-h-screen w-full max-w-[850px] flex-col items-start px-6 py-10">
        <Header />
        <div className="text-2xl font-bold mb-6">
          <h2>Share your thoughts, create your own feed</h2>
          <h3>
            <a>Join</a> Postfeed will get you a custom link to share with some
            features, feel free to share everything
          </h3>
        </div>

        <h1 className="text-xl">
          <a href="#" className="text-[#8bc34a]">
            Visit creator postfeed blog
          </a>
        </h1>
        <Footer />
      </div>
    </main>
  )
}
