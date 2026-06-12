import React from 'react'

export const Header = () => {
  return (
    <>
      <header className="flex flex-col gap-4 mb-10">
        <span className="flex gap-4 text-3xl font-bold">
          <a href="">ᐕ)੭</a>
          {/* <a href="">
          (U ˘ᴥ˘)੭
          </a> */}
          <h1>Postfeed</h1>
        </span>
        <div>
          <h2 className="text-xl font-bold">
            A blog platform, minimal, cute, made minimal, for minimal doggos
          </h2>
        </div>
        <nav className="flex flex gap-[10px] text-[#8bc34a] text-xl">
          {/* <a href="#">Home</a> */}
          {/* conditinal rendering tabs */}
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </nav>
      </header>
    </>
  )
}
