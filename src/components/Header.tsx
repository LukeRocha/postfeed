import React from 'react'

export const Header = () => {
  return (
    <>
      <header className="flex flex-col gap-4 mb-[60px]">
        <span className="flex gap-4 text-3xl font-bold">
          <a href="">ᐕ)੭</a>
          {/* <a href="">
          (U ˘ᴥ˘)੭
          </a> */}
          <h1>Postfeed</h1>
        </span>
        <div>
          <h2 class="text-xl font-bold">
            A blog platform, minimal, cute, made minimal, for minimal doggos
          </h2>
        </div>
        <nav className="flex flex gap-[10px] text-[#8bc34a] text-xl">
          {/* <a href="#">Home</a> */}
          <a href="#">Explore</a>
          <a href="#">Login</a>
          <a href="#">Register</a>
        </nav>
      </header>
    </>
  )
}
