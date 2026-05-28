'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from '../../layout/header/logo'

const Signin = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: any) => {

    e.preventDefault()

    try {

      const response = await fetch('http://127.0.0.1:8000/api/login', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          email,
          password
        })

      })

      const data = await response.json()

      console.log(data)

      if (data.success) {

        alert('Login Successful 😎🔥')

      } else {

        alert(data.message)

      }

    } catch (error) {

      console.log(error)

      alert('Something went wrong 😭')

    }

  }

  return (
    <>
      <div className="mb-10 text-center mx-auto inline-block max-w-[160px]">
        <Logo />
      </div>

      <span className="my-8 flex items-center justify-center text-center">
        <span className="flex-grow border-t border-white/20"></span>
        <span className="mx-4 text-base text-white">OR</span>
        <span className="flex-grow border-t border-white/20"></span>
      </span>

      <form onSubmit={handleLogin}>

        <div className="mb-[22px]">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-white/20 border-solid bg-transparent px-5 py-3 text-base outline-hidden transition placeholder:text-grey focus:border-primary text-white"
          />
        </div>

        <div className="mb-[22px]">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-white/20 border-solid bg-transparent px-5 py-3 text-base outline-hidden transition placeholder:text-grey focus:border-primary text-white"
          />
        </div>

        <div className="mb-9">
          <button
            type="submit"
            className="bg-primary w-full py-3 rounded-lg text-lg text-white font-medium border border-primary hover:text-primary hover:bg-transparent cursor-pointer"
          >
            Sign In
          </button>
        </div>

      </form>

      <p className="text-body-secondary text-white text-base">
        Not a member yet?{" "}
        <Link href="/signup" className="text-primary hover:underline">
          Sign Up
        </Link>
      </p>
    </>
  )
}

export default Signin