import { Button } from "@heroui/button";

import { Input } from "@heroui/input";

import { Radio, RadioGroup } from "@heroui/radio";

import { useForm, Controller } from "react-hook-form";

import { zodResolver } from '@hookform/resolvers/zod'

import * as zod from 'zod'

import axios from "axios";

import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import Login from './../Login/Login';





export default function Register() {



  const [errorMsg, setErrorMsg] = useState(null)

  const [isLoading, setIsLoading] = useState(false)

  const [activeTab, setActiveTab] = useState("register");

  const navigate = useNavigate()



  // schema

  const schema = zod.object({

    name: zod.string().min(4, 'name at least 4'),

    email: zod.string().email('Email is not valid'),

    password: zod.string().regex(

      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,

      'Password must contain at least one special character'

    ),

    rePassword: zod.string(),

    username: zod.string().regex(/^[a-z0-9_]{3,30}$/, 'Username must contain letters, numbers or underscore'),

    dateOfBirth: zod.coerce.date().refine((value) => {

      return new Date().getFullYear() - value.getFullYear() >= 18

    }, 'You must be at least 18 years old'),

    gender: zod.enum(['male', 'female']),

  }).refine((values) => values.password === values.rePassword, {

    path: ['rePassword'],

    message: 'Confirm Password do not match'

  })



  const {

    handleSubmit,

    register,

    control,

    formState: { errors }

  } = useForm({

    defaultValues: {

      name: "Lujaina Muhammed",

      username: 'luj',

      email: "lujy@gmail.com",

      password: "Es@123456",

      rePassword: "Es@123456",

      dateOfBirth: "2002-07-17",

      gender: ""

    },

    resolver: zodResolver(schema),

    mode: 'onTouched'

  })



  function handelRegister(values) {

    setErrorMsg(null)

    setIsLoading(true)



    axios.post('https://route-posts.routemisr.com/users/signup', values)

      .then((res) => {

        if (res.data.success) {

          navigate('/login')

        }

      })

      .catch((err) => {

        setErrorMsg(err.response?.data?.message)

        setTimeout(() => {

          setErrorMsg(null)

        }, 2000)

      })

      .finally(() => {

        setIsLoading(false)

      })

  }



  return (

 <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">



    <div className="flex flex-col justify-center">

      <h1 className="text-5xl font-bold text-blue-800 mb-4">

        Trendora

      </h1>



      <p className="text-gray-700 text-lg font-semibold mb-6">

        Connect with friends and the world around you on Trendora.

      </p>



      <div className="bg-blue-100 rounded-2xl shadow p-6 border border-gray-200">

        <h4 className="text-blue-700 font-semibold text-lg mb-2">

          About Trendora

        </h4>



        <h3 className="font-bold text-lg mb-2">

          A Social app Created on 2026 to connect people allover the world together

        </h3>



        <p className="text-gray-700 text-sm mb-4">

          Trendora is an app created under Route Academy Center supervision...

        </p>



        <div className="grid grid-cols-2 gap-3 text-center text-sm">

          <div className="border-2 rounded-xl p-2 font-bold text-blue-800">Real Time Posts <br /> 24/7</div>

          <div className="border-2 rounded-xl p-2 font-bold text-blue-800">Share Media <br /> Posts & Media</div>

          <div className="border-2 rounded-xl p-2 font-bold text-blue-800">1000+ <br /> Users</div>

          <div className="border-2 rounded-xl p-2 font-bold text-blue-800">Notification System <br /> Stay updated</div>

        </div>

      </div>

    </div>



    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md mx-auto">



     <div className="flex mb-4 bg-gray-100 rounded-xl p-1">

 

  <button

    onClick={() => setActiveTab("login")}

    className={`w-1/2 py-2 ps-9 font-semibold rounded-xl ${

      activeTab === "login"

        ? "bg-white shadow text-blue-700"

        : "text-gray-600"

    }`}

  >

    Login

  </button>



  <button

    onClick={() => setActiveTab("register")}

    className={`w-1/2 py-2 rounded-xl font-semibold ${

      activeTab === "register"

        ? "bg-white shadow text-blue-700"

        : "text-gray-600"

    }`}

  >

    Register

  </button>



</div>

{activeTab === "register" && (

  <form onSubmit={handleSubmit(handelRegister)}>

    {/* الفورم كله زي ما هو بدون أي تغيير */}

  </form>

)}





      {activeTab === "register" ? (

  <>

    <h2 className="font-bold text-2xl mb-1">

      Create a new account

    </h2>

    <p className="text-gray-500 text-sm mb-4">

      It's quick and easy.

    </p>



    {errorMsg && (

      <small className="text-red-500">{errorMsg}</small>

    )}



    <form onSubmit={handleSubmit(handelRegister)}>

     

     

      <Input label="Full Name" className="mb-3" {...register('name')} />

      {errors.name && <small className="text-red-500">{errors.name.message}</small>}



      <Input label="Username" className="mb-3" {...register('username')} />

      {errors.username && <small className="text-red-500">{errors.username.message}</small>}



      <Input label="Email" className="mb-3" {...register('email')} />

      {errors.email && <small className="text-red-500">{errors.email.message}</small>}



      <Input type="date" className="mb-3" {...register('dateOfBirth')} />

      {errors.dateOfBirth && <small className="text-red-500">{errors.dateOfBirth.message}</small>}



      <Controller

        name="gender"

        control={control}

        render={({ field }) => (

          <RadioGroup {...field} label="Gender" className="mb-3">

            <Radio value="male">Male</Radio>

            <Radio value="female">Female</Radio>

          </RadioGroup>

        )}

      />

      {errors.gender && <small className="text-red-500">{errors.gender.message}</small>}



      <Input type="password" label="Password" className="mb-3" {...register('password')} />

      {errors.password && <small className="text-red-500">{errors.password.message}</small>}



      <Input type="password" label="Confirm Password" className="mb-3" {...register('rePassword')} />

      {errors.rePassword && <small className="text-red-500">{errors.rePassword.message}</small>}



      <Button

        isLoading={isLoading}

        type="submit"

        className="w-full mt-2"

        color="primary"

      >

        {isLoading ? 'Loading...' : 'Create New Account'}

      </Button>

    </form>

  </>

) : (

  <Login />

)}

    </div>

  </div>



</div>

  )

} 