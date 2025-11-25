import * as zod from 'zod'

export const registerSchema = zod.object({
  name: zod.string().nonempty('Name is required').min(3,"Name must be at least 2 characters"),
  email: zod.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Please enter a valid email address.'),
  password: zod.string().nonempty('Password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'Password must include uppercase, lowercase, number, and symbol (min 8 chars).'),
  rePassword: zod.string().nonempty('Re password is required'),
  dateOfBirth: zod.coerce.date('Date is required').refine((value)=>{
    const userAge = value.getFullYear();
    const now = new Date().getFullYear();
    return (now-userAge)>=18;
  },'Age must be greater than 18.'),
  gender: zod.string().nonempty('Gender is required')
}).refine((data)=>data.password===data.rePassword,{path:['rePassword'],message:'Passwords do not match.'})