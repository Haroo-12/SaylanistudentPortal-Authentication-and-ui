import React, { useContext, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BookOpen, LayoutDashboard, WalletCards, Fingerprint, FileCheck, CalendarCheck2 } from 'lucide-react';
import { Modecontextchange } from '../Comonents/Context/ModeContext';
import { ListEnd } from 'lucide-react';

const Sidebar = () => {
        let {userdata , setuserdata , status , setstatus} = useContext(Modecontextchange)
function handleNav(){
setstatus(!status)
console.log(status)
}
function CloseNav(){
   setstatus(true)
}
    const Links = [
        {
to : "/mainpage",
icon : LayoutDashboard,
label : "Dashboard"
        },
        {
            to : "/mainpage/progress",
            icon : BookOpen,
            label : "Progress"
        },
        {
            to : "/mainpage/attendence",
            icon : Fingerprint,
            label : "attendence",
        },
        {
            to :"/mainpage/payment",
            icon : WalletCards,
            label : "Payment"
        }, 
        {
            to : "/mainpage/assigment",
            icon : FileCheck,
            label : "Assigment",
        },
        {
          to : "/mainpage/quiz",
          icon : CalendarCheck2,
          label : "Quiz",  
        }
    ]
  return (
    <>
     <button className='text-xl font-bold absolute z-10 top-3 left-5 lg:hidden' onClick={()=>{
        handleNav()
     }}>
<ListEnd/>
      </button>
   <div className={`
  ${status ? "-translate-x-full" : "translate-x-0"}
  fixed top-0 left-0  w-[70%] bg-gray-50
  transition-transform duration-300

  lg:static lg:translate-x-0 lg:w-[15%] lg:flex lg:flex-col justify-between items-center
`}>
     
  <div>
      <div className='w-full flex justify-center items-center border-b border-gray-300'>
<img src="https://lms.saylanimit.com/logo.png" alt="" className='w-[100px] h-[80px] p-2 '/>
 
    </div>
         <div className='font-bold flex flex-col  mt-5 '>
      {Links.map((items , index)=>{
        return(
            
            <div className='flex gap-3 text-normal  items-center p-4' key={index}>
            <span to={items.to}><items.icon/></span>
            <NavLink  to={items.to} onClick={()=>{CloseNav()}}>{items.label}</NavLink>
            </div>

        
        )
      })}

      </div>
  </div>
    
        <div className=''>
       <div className='w-full m-1 flex items-center flex-wrap justify-between pt-4'>
             <div className='font-bold p-2 mx-1'>{userdata?.user?.user_metadata?.name}</div>
            <div className='w-[50px] h-[50px] mx-1  rounded-full'>
            <img 
  src={userdata?.user?.user_metadata?.avatar}
  className='w-full h-full object-contain rounded-full bg-white' 
/>
            </div>
       </div>
     
        </div>

        </div>
    
</>
    
      

  
  )
}

export default Sidebar
