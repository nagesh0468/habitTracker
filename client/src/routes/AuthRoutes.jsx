import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SignUp from '../pages/auth/signup/SignUp'
import SignIn from '../pages/auth/signin/SignIn'


function AuthRoutes() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<SignIn />} />
        <Route path='/signup' element={ <SignUp />} />  
      </Routes>
    </div>
  )
}

export default AuthRoutes