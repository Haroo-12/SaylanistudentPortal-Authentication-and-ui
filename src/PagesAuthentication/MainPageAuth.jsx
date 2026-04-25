import React, { useState } from 'react'
import Signup from './Signup'
import Signin from './Signin'
import Button from '../Comonents/Button'
import { useContext } from 'react'
import { Modecontextchange } from '../Comonents/Context/ModeContext'

const MainPageAuth = () => {
    let {mode ,setmode , userdata} = useContext(Modecontextchange)
 
  return (
    <div>
     <div className='w-full  flex justify-center items-center  text-gray-500'>
      <div className='lg:w-[35%] w-full '>
<div className='w-full flex justify-center items-center flex-col'>
  <img src="https://lms.saylanimit.com/logo.png" alt="" className='w-[110px] h-[70px]'/>
  <p className='text-normal text-black '>Student Portal</p>
</div>
    <div className='flex justify-evenly bg-gray-100 mt-1 m-1 rounded  '>
               <Button 
        text="Login" 
        className='m-1 bg-white px-18 py-1 text-[12px] lg: text-[16px] font-normal  sm:font-normal lg:font-bold' 
        onClick={() => setmode("signin")}
      />

      <Button 
        text="Create Password" 
        className='m-1 bg-white px-10 py-1 text-[12px] lg: text-[16px] font-normal sm:font-normal lg:font-bold' 
      onClick={() => setmode("signup")}
      />
    </div>
<div className='w-full bg'>
    {
    mode == "signup" ? <Signup/> : <Signin/>
 }
</div>
      </div>
      
    </div>

    </div>
  )
}

export default MainPageAuth
