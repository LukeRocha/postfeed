import React, { useState, useEffect } from 'react'
import { Input } from './Input'
import { Button } from '../Button'
import { z } from 'zod'
import { trpc } from '../../trpc/client'

type RegisterFormData = {
  name: string
  userName: string
  email: string
  // birthDate: Date,
}

export const RegisterForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState<RegisterFormData>({
    name: '',
    // birthDate: ,
    userName: '',
    email: '',
  })

  useEffect(() => {
    console.log(form)
  }, [form])

  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault()
          setIsSubmitting(true)
          setErrorMessage('')

          try {
            await trpc.user.register.mutate(form)
          } catch (error) {
            setErrorMessage('...')
          } finally {
            setIsSubmitting(false)
          }
        }}
        className="flex flex-col w-[50%] gap-4 items-start sm:w-[95%] gap-4"
      >
        <h1 className="text-2xl font-bold">Join postfeed</h1>
        <Input
          type="text"
          placeholder="Input your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        {/* <Input
          type="number"
          placeholder="Birth date"
          value={form.birthDate}
          onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
        /> */}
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
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Button>Submit</Button>
      </form>
    </>
  )
}
