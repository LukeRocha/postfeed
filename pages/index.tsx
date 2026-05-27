import { Header } from '../src/components/Header'
import { Post } from '../src/components/Post'
import { RegisterForm } from '../src/components/form/RegisterForm'
import { Footer } from '../src/components/Footer'
export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#090315] text-[#c7d1cd]">
      <div className="mx-auto flex min-h-screen w-full max-w-[850px] flex-col items-start px-6 py-10">
        <Header />
        <RegisterForm />
        <Post />
        <Footer />
      </div>
    </main>
  )
}
