import React from 'react'

export const Footer = () => {
  return (
    <div className="flex flex-col items-center m-auto gap-3">
      <h3>Pimpolho INC.</h3>
      <nav className="flex gap-4">
        <a href="#" className="text-[#8bc34a]">Policy</a> |
        <a href="#" className="text-[#8bc34a]">Terms</a> |
        <a href="#" className="text-[#8bc34a]">Social</a> |
        <a href="#" className="text-[#8bc34a]">Contact</a> 
      </nav>
    </div>
  )
}
