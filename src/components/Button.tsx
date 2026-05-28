import React, { type ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  background?: string
}

export const Button = ({ children, ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className="flex p-2 w-full justify-center rounded bg-[#75a53f] text-[#c7d1cd]"
    >
      {children}
    </button>
  )
}
