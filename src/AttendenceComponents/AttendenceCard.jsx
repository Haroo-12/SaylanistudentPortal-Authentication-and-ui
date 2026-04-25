// import { icons } from 'lucide-react'
import { icons } from 'lucide-react'
import React from 'react'
import Card from '../Comonents/Card'
import { CalendarRange , Check ,  X } from 'lucide-react';

const AttendenceCard = () => {
    let attendeceCard = [
        {
            Numbers : 86,
            iconss : CalendarRange,
            Labels : "Totalclasses",

        },
        {
            Numbers : 42,
            iconss : Check,
            Labels : "Present"
        },
        {
            Numbers : 0,
            iconss : X,
            Labels : "Leave"
        },
        {
            Numbers : 44,
            iconss : X,
            Labels : "Absent"
        }
    ]
  return (
    <div className='flex-col w-full gap-4 flex justify-center lg:flex-row sm:flex-col'>
        
    {
        attendeceCard.map((items , index)=>{
            return(
                <>
                <Card items={items} key={index}/>
                </>
            )
        })
    }
    </div>
  )
}

export default AttendenceCard
