'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from '../../layout/header/logo'
import SocialSignUp from '../SocialSignUp'

const SignUp = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async (e: any) => {

    e.preventDefault()

    try {

      const response = await fetch('http://127.0.0.1:8000/api/register', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          name,
          email,
          password
        })

      })

      const data = await response.json()

      console.log(data)

      alert('Signup Successful 😎🔥')

    } catch (error) {

      console.log(error)

      alert('Something went wrong 😭')

    }

  }

  return (
    <>
      <div className='mb-10 text-center mx-auto inline-block max-w-[160px]'>
        <Logo />
      </div>

      <SocialSignUp />

      <span className='my-8 flex items-center justify-center text-center'>
        <span className='flex-grow border-t border-white/20'></span>
        <span className='mx-4 text-base text-white'>OR</span>
        <span className='flex-grow border-t border-white/20'></span>
      </span>

      <form onSubmit={handleSignup}>

        <div className='mb-[22px]'>
          <input
            type='text'
            placeholder='Name'
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='w-full rounded-md border border-white/20 border-solid bg-transparent px-5 py-3 text-base outline-hidden transition placeholder:text-grey focus:border-primary text-white'
          />
        </div>

        <div className='mb-[22px]'>
          <input
            type='email'
            placeholder='Email'
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full rounded-md border border-white/20 border-solid bg-transparent px-5 py-3 text-base outline-hidden transition placeholder:text-grey focus:border-primary text-white'
          />
        </div>

        <div className='mb-[22px]'>
          <input
            type='password'
            placeholder='Password'
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full rounded-md border border-white/20 border-solid bg-transparent px-5 py-3 text-base outline-hidden transition placeholder:text-grey focus:border-primary text-white'
          />
        </div>

        <div className='mb-9'>
          <button
            type='submit'
            className='flex w-full items-center text-lg text-white font-medium justify-center rounded-md bg-primary px-5 py-3 transition duration-300 ease-in-out hover:bg-transparent hover:text-primary border-primary border cursor-pointer'>
            Sign Up
          </button>
        </div>

      </form>

      <p className='text-body-secondary mb-4 text-white text-base'>
        By creating an account you are agree with our{' '}
        <a href='/#' className='text-primary hover:underline'>
          Privacy
        </a>{' '}
        and{' '}
        <a href='/#' className='text-primary hover:underline'>
          Policy
        </a>
      </p>

      <p className='text-body-secondary text-white text-base'>
        Already have an account?
        <Link href='/' className='pl-2 text-primary hover:underline'>
          Sign In
        </Link>
      </p>
    </>
  )
}

export default SignUp