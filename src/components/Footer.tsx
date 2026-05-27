import React from 'react'

export const Footer = () => {
  return (
    <div className="inset-0 flex flex-col items-center m-auto gap-3 mt-8 h-full text-md mt-auto sm:text-sm ">
      <h3>Pimpolho INC.</h3>
      <nav className="flex gap-4 sm:font-sx">
        <a href="#" className="text-[#8bc34a]">
          Policy
        </a>{' '}
        |
        <a href="#" className="text-[#8bc34a]">
          Terms
        </a>{' '}
        |
        <a href="#" className="text-[#8bc34a]">
          Social
        </a>{' '}
        |
        <a href="#" className="text-[#8bc34a]">
          Contact
        </a>
      </nav>
    </div>
  )
}
