import React from 'react'
import Card from '../Comonents/Card'
import { NotebookText  , Check ,  X , NotebookPen } from 'lucide-react';
const AssigmentCard = () => {
let assimentcard = [
        {
        Numbers : 37,
        iconss : NotebookPen,
        Labels : "Total"
        },
                {
        Numbers : 2,
        iconss : NotebookText ,
        Labels : "Submited"
        },
                        {
        Numbers : 0,
        iconss : Check,
        Labels : "Approved"
        },
       {
        Numbers : 2,
        iconss : X,
        Labels : "Not Approved"
        },
]
  return (
    <div className='flex flex-col justify-center gap-4 lg:flex-row sm:flex-col'>

      {
        assimentcard.map((items ,index)=>{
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

export default AssigmentCard
