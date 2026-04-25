import React from 'react'

const Card = ({items}) => {
      const Icon = items.iconss; 
  return (
    
      <div className='w-full sm:w-full lg:w-[24%] flex-shrink-0 h-[120px]   flex justify-around items-center bg-white shadow border border-gray-200 rounded-xl'>
<div className='flex flex-col gap-2 '>
    <h1 className='font-bold text-2xl'>{items.Numbers}</h1>
    <h1 className='font-normal'>{items.Labels}</h1>
</div>
<div className='w-[40px] h-[40px] bg-gray-200 rounded-full flex justify-center items-center'>
<Icon size={20}/>
</div>
      </div>

  )
}

export default Card
