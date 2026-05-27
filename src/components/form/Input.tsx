import React from 'react'
import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  background?: string
}

export const Input = ({ ...props }: InputProps) => {
  return (
    <>
      <input
        {...props}
        className="flex w-full pl-1 h-3 py-[22px] text-white border border-[#8bc34a] rounded"
      />
    </>
  )
}
