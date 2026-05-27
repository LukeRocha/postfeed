import React, { useState } from 'react'
import { Input } from './Input'

type RegisterFormData = {
  name: string
  userName: string
  mail: string
}

export const RegisterForm = () => {
  const [form, setForm] = useState<RegisterFormData>({
    name: '',
    userName: '',
    mail: '',
  })

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
        className="flex flex-col items-center w-[50%] gap-4 items-start"
      >
        <h1 className="text-2xl font-bold">Join postfeed</h1>
        <Input
          type="text"
          placeholder="Input your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          title="userName"
          type="text"
          placeholder="Input your username"
          value={form.userName}
          onChange={(e) => setForm({ ...form, userName: e.target.value })}
        />
        <Input
          type="text"
          placeholder="Input your e-mail"
          value={form.mail}
          onChange={(e) => setForm({ ...form, mail: e.target.value })}
        />
      </form>
    </>
  )
}
