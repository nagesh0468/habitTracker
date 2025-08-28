import React, { isValidElement, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {useAuth} from '../../../context/AuthContext'

function SignUp() {
  const navigate = useNavigate()
  const [data, setData] = useState({
    name : "", 
    email : "",
    password : ""
  })
  const { userRegister } = useAuth()

  const {name, email, password} = data;

  const handleSubmit = (e) =>{
  e.preventDefault()
  userRegister(data)
  setData(data)
  navigate('/', {state : {
    mail : data.email
  }})


  }

  const handleChange = (e) => {
     const {name, value} = e.target;
     setData(prev => ({
      ...prev,
      [name] : value
     }))
  }

  return (
     <div className="w-full min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
        
        <h2 className="text-black font-bold text-2xl text-center mb-6">
           Sign Up
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
              name='name'
              value={name}
              onChange={handleChange}
            />
          </div>
           {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
              name='email'
              value={email}
               onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-600"
              name='password'
              value={password}
              onChange={handleChange}
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-slate-700 transition duration-200"
            
          >
            Sign Up
          </button>
        </form>

        {/* Extra links */}
        <p className="text-sm text-center text-gray-600 mt-4">
         Already have an account?{" "}
          <Link to="/" className="text-slate-900 font-semibold  hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp