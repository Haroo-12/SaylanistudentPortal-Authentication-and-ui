import React from 'react'
import Button from '../Comonents/Button'
import { useNavigate } from 'react-router-dom'
const DashboardMainCard = ({className="" ,classNametwo="" , classNamethree}) => {
    const navigate = useNavigate()
  return (
    <div className='w-full flex flex-col lg:flex-row sm:flex-colflex gap-4 justify-between'>
       <div className={`w-full lg:w-1/2 ${className} bg-white border border-gray-100  shadow  rounded-xl`}>
       <div className='bg-gray-100'>
   <div className='w-full'>
               <div className='w-full bg-gray-100 flex rounded-xl flex-wrap justify-between py-3'>
            <h1 className='text-3xl font-bold px-1 py-2'>Modern Web Application Development </h1>
                <Button text="Enrolled" className='px-4 py-2 rounded  mt-2 mx-1'/> 

               </div>
                <div className='font-normal px-1'>WMA</div>

            </div>
                    <div className={`py-3 px-2 flex justify-center ${classNametwo}`}>
              <div className='rounded bg-green-300 px-1 py-1 w-[30%] m-1'>
<p>Tue 09:00 AM - 11:00 AM</p>
              </div>
  <div className='rounded bg-blue-300 px-1 py-1 w-[30%] m-1'>
<p>Tue 09:00 AM - 11:00 AM</p>
              </div>
  <div className='rounded bg-purple-300 px-1 py-1 w-[30%] m-1'>
<p>Tue 09:00 AM - 11:00 AM</p>
              </div>
            </div>
       </div>
         
         
         <div className='w-full flex justify-center'>
   <div className='w-[95%]'>
                
<div className="flex justify-end mb-1">
  <span className="text-sm font-medium text-body">66%</span>
</div>
<div className="w-full bg-white border-1 border-gray-200 rounded-full h-2">
  <div className="bg-green-500 h-2  rounded-full" style={{width:"66%"}}></div>
</div>
 <div className='w-full  flex flex-wrap justify-center items-center self-center mt-2  '>
<div className='w-[47%]  p-2 m-1 font-bold text-gray-400'> <span className='text-black font-normal'>Batch:</span>8</div>
<div className='w-[47%]  p-2 m-1 font-bold text-gray-400 text-center'> <span className='text-black font-normal'>Roll No:</span> 49884</div>
<div className='w-[47%]  p-2 m-1 font-bold text-gray-400 '> <span className='text-black font-normal'>Location:</span> Latifabad</div>
<div className='w-[47%]  p-2 m-1 font-bold text-gray-400 text-center'> <span className='text-black font-normal'>City:</span>Hyderabad</div>

 </div>
 <div className='w-full mt-2 '>
<Button text="View details" className=' mt-3 mb-3 w-[100%] px-4 py-3' onClick={()=>{navigate("/mainpage")}}/>
</div>

            </div>
         </div>
        </div>
        <div className={`w-[100%] block ${classNamethree} lg:w-[32%]  sm:w-[100%] w-full  bg-white shadow border  border-gray-300 h-[200px] rounded-xl pb-4`}>
            <div className=' flex justify-center gap-4 p-1 bg-gray-100 shadow mt-1 mx-4 w-[90%] rounded-2xl'>
<button className='px-2 cursor-pointer rounded-xl  py-2 bg-white  border-gray-500 shadow'>Assigments</button>
<button className='px-2 cursor-pointer rounded-xl  py-2 bg-white  border-gray-500 shadow'>Quizes</button>
<button className='px-2 cursor-pointer rounded-xl py-2 bg-white  border-gray-500 shadow'>Events</button>
            </div>
            <div className='text-2xl text-gray-400 mt-7 flex justify-center items-center'>
No upcoming quizzes

            </div>
        </div>
    </div>
  )
}

export default DashboardMainCard
