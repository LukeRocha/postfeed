import React, { useState } from 'react'
import { Input } from './Input'
import { Button } from '../Button'

type LoginForm = {
  userName: string
  password: string
}

export const LoginForm = () => {
  const [form, setForm] = useState<LoginForm>({
    userName: '',
    password: '',
  })

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
        className="flex flex-col items-center w-[50%] gap-4 items-start sm: w-[80%] gap-4 sm:m-auto"
      >
        <h1 className="text-2xl font-bold">Login</h1>
        <Input
          title="userName"
          name="userName"
          type="text"
          placeholder="Username"
          value={form.userName}
          onChange={(e) => setForm({ ...form, userName: e.target.value })}
          className="min-w-[50%]"
        />

        <Input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button>Login</Button>
      </form>
    </>
  )
}
