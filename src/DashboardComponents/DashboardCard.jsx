import React from 'react'
import { Clock8 , GraduationCap ,  NotebookText  } from 'lucide-react';

const DashboardCard = () => {
    const Links = [
    {
      attend : "42/85",
      label : "Attendence",
      icon : Clock8
    },
    {
      attend : "34/37",
      label : "Assigment",
      icon : GraduationCap,
    }
  ] 
  const daily = [
    {
        days : "sun",
        date : 19,
    },
    {
        days : "mon",
        date : 20,
    },
    {
        days : "tue",
        date : 21,
    },
    {
        days : "wed",
        date : 22,
    },
    {
        days : "thu",
        date : 23,
    },
    {
        days : "fri",
        date : 24
    }
  ] 
const highlightdays = ["sun", "tue", "thu"];
  return (
    <div className='w-full'>
      <div className='lg:flex-row sm:flex-col flex-col w-full flex gap-6'>
{
  Links.map((items , index)=>{
    const Icon = items.icon;

  return (
    <>

        <div key={index} className="w-[100%] lg:w-[32%] sm:w-[100%]  bg-white shadow border border-gray-300 px-5 py-5 flex justify-between items-center rounded-xl">
 <div className='flex flex-col text-2xl p-1'>
     <span>{items.attend}</span>
    <p>{items.label}</p>
 </div>
  <div>
     <div className='w-[40px] h-[40px] p-2 bg-[#63bc88] shadow rounded-full flex justify-center items-center'>
          <Icon size={22} color="white" />
        </div>
  </div>
  </div>
    </>
  )
  })
}
<div className='w-[100%] lg:w-[32%] sm:w-[100%]  bg-white shadow border border-gray-300 px-5 py-5 rounded-xl '>
<div className='flex gap-3'>

   <span className='text-normal p-1'><NotebookText size={30}/></span>
    <h1 className='text-xl font-bold p-1'>Class Schedule</h1>
</div>
<div className='w-full flex gap-2 pt-3'>
{
    daily.map((items , index)=>{
        const highlight = highlightdays.includes(items.days)
        return (
            <>
    <div className={`w-[20%] h-[60px] rounded-xl border  border-gray-300 ${highlight ? "bg-green-500 text-white " : "bg-white text-black"}  ` } key={index}>
<div className='flex justify-center items-center flex-col'>
    <span className=''>{items.days.charAt(0).toUpperCase() + items.days.slice(1)}</span>
    <span className=''>{items.date}</span>
</div>
</div>
            </>
        )
    })
}


</div>

</div>
</div>
    </div>
  )
}

export default DashboardCard
