import React from 'react'

const Percentage = () => {
  return (
    <div className='mt-3 '>
      <div className='w-full  bg-white border border-gray-200 rounded-xl'>
<h1 className='text-xl font-bold px-8 py-3 pt-4'>Attendence Overview</h1>
<div className='w-full flex justify-center'>
<div className='w-[95%] h-[10px] bg-gray-100 rounded-xl '>
<div className='w-[75%] bg-red-500 rounded-xl h-[10px]'></div>
</div>
</div>
<p className='px-8 py-1 text-red-500 pb-2 pt-2'>Your attendance is below 75%. Please improve your attendance.</p>

      </div>
    </div>
  )
}

export default Percentage
