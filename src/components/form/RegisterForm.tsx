import React, { useState, useEffect } from 'react'
import { Input } from './Input'
import { Button } from '../Button'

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

  useEffect(() => {
    console.log(form)
  }, [form])

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault()
        }}
        className="flex flex-col items-center w-[50%] gap-4 items-start sm: w-[80%] gap-4 sm:m-auto"
      >
        <h1 className="text-2xl font-bold">Join postfeed</h1>
        <Input
          type="text"
          placeholder="Input your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <span className="flex items-end gap-2">
          <Input
            title="userName"
            name="userName"
            type="text"
            placeholder="Username"
            value={form.userName}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
            className="min-w-[50%]"
          />
          <label htmlFor="userName">.postfeed.dev</label>
        </span>
        <Input
          type="text"
          placeholder="Input your e-mail"
          value={form.mail}
          onChange={(e) => setForm({ ...form, mail: e.target.value })}
        />
        <Button>Submit</Button>
      </form>
    </>
  )
}
