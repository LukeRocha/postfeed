import { Header } from '../components/Header'
import { LoginForm } from '../components/form/LoginForm'
import { Footer } from '../components/Footer'

export default function Loginpage() {
  return (
    <main className="w-full bg-[#090315] text-[#c7d1cd]">
      <div className="mx-auto flex min-h-screen w-full max-w-[850px] flex-col items-start px-6 py-10">
        <Header />
        <LoginForm />
        <Footer />
      </div>
    </main>
  )
}
