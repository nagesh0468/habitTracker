import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/app/Home'
import CreateHobbies from '../pages/app/createHobbies'
import HabiesData from '../pages/app/HabiesData'
import LayoutComponent from '../components/layout/Layout'



function AppRputes() {
  return (
    <div className='mt-16 '>
    <Routes>
      <Route   element={<LayoutComponent />}> 
      <Route path='/' element={<Home/>} />
      <Route path='/create' element={<CreateHobbies/>} />
      <Route path='/hobbies/:id' element={<HabiesData/>} />
      </Route>
    </Routes>
    </div>
  )
}

export default AppRputes