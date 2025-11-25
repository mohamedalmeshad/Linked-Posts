import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { signUp } from "../Services/AuthServices";
import {registerSchema} from "../Schema/RegisterSchema";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError,setApiError] = useState(null);
  const toLogin = useNavigate()
  let{handleSubmit,register,formState:{errors}}= useForm({
    defaultValues:{
      name: '',
      email: '',
      password: '',
      rePassword: '',
      dateOfBirth: '',
      gender: ''
    },
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
    reValidateMode: 'onBlur'
  })
  
  async function sendData(data){
    setLoading(true)
    const response = await signUp(data);
    setLoading(false)
    if(response.message == 'success'){
      toLogin('/login')
    }else{
      setApiError(response.error)
    }
  }
  return (
    <>
      <section className="py-10 w-md">
        <h1 className="text-blue-600 text-center text-6xl font-bold mb-4">Linked Posts</h1>
        <div className="bg-white rounded-2xl shadow-2xl py-10 px-6">
          <h2 className="text-2xl text-center font-bold mb-4">Create a new account</h2>
          <form onSubmit={handleSubmit(sendData)}className="flex flex-col gap-4">
            <Input label="Name" type="text" isInvalid={Boolean(errors.name)} errorMessage={errors.name?.message}  {...register('name')} variant="bordered" />
            <Input onClick={()=>setApiError(null)} label="Email" type="email" isInvalid={Boolean(errors.email)} errorMessage={errors.email?.message} {...register('email')} variant="bordered" />
            <Input label="Password" type="password" isInvalid={Boolean(errors.password)} errorMessage={errors.password?.message} {...register('password')} variant="bordered" />
            <Input label="Confirm Password" type="password" isInvalid={Boolean(errors.rePassword)} errorMessage={errors.rePassword?.message} {...register('rePassword')} variant="bordered" />
            <div className="flex gap-3">
              <Input label="Date of birth" type="date" isInvalid={Boolean(errors.dateOfBirth)} errorMessage={errors.dateOfBirth?.message} {...register('dateOfBirth')} variant="bordered" />
              <Select className="max-w-xs" isInvalid={Boolean(errors.gender)} errorMessage={errors.gender?.message} {...register('gender')} label="Gender" variant="bordered">
                  <SelectItem key={'male'}>Male</SelectItem>
                  <SelectItem key={'female'}>Female</SelectItem>
              </Select>
            </div>
            {apiError && <p className="text-center text-yellow-300">{apiError}</p>}
            <Button type='submit' isLoading={loading} disabled={loading} className="bg-green-500 text-white">Sign Up</Button>
            <Link className="text-blue-500 text-center" to={'/login'}>Already have an account?</Link>
          </form>
        </div>
      </section>
    </>
  );
}
