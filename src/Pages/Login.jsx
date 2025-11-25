import { Button, Input } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { loginSchema } from '../Schema/LoginSchema';
import { signIn } from '../Services/AuthServices';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const {setIsLoggedIn} = useContext(AuthContext)
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null)
  const toFeedPage = useNavigate()
  const {handleSubmit,register,formState:{errors}} = useForm({
    defaultValues:{
      email: '',
      password: ''
    },
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur'
  }
  );
  async function sendData(data){
    setLoading(true)
    const response = await signIn(data)
    setLoading(false)
    if (response.message == 'success'){
      localStorage.setItem('token',response.token);
      setIsLoggedIn(response.token)      
      toFeedPage('/')
    } else{
      if (response.error.includes('fails to match the required pattern')){
        setApiError("The password that you've entered is incorrect.")
      }else{
        setApiError(response.error)
      }
    }         
  }
  return (
    <>
      <section className="py-10 w-md">
        <h1 className="text-blue-600 text-center text-6xl font-bold mb-4">Linked Posts</h1>
        <div className="bg-white rounded-2xl shadow-2xl py-10 px-6">
          <h2 className="text-2xl text-center font-bold mb-4">Log in to Linked Posts</h2>
          <form onSubmit={handleSubmit(sendData)} className="flex flex-col gap-4">
            <Input  label="Email" type="email" isInvalid={Boolean(errors.email)} errorMessage={errors.email?.message} {...register('email')} variant="bordered" />
            <Input label="Password" type="password" isInvalid={Boolean(errors.password)} errorMessage={errors.password?.message} {...register('password')} variant="bordered" />
            {apiError && <p className="text-center text-red-500">{apiError}</p>}
            <Button type='submit' isLoading={loading}  className="bg-blue-500 text-white">Log In</Button>
            <p className='text-center'>Don’t have an account?
            <Link className="text-blue-500 text-center" to={'/register'}> Create one</Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
