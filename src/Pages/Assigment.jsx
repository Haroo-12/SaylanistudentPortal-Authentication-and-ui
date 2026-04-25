import React from 'react'
import AssigmentCard from '../AssigmentComponents/AssigmentCard'
import AssignmentTable from '../AssigmentComponents/AssignmentTable'

const Assigment = () => {
    
  return (
    <div className='pt-4'>
       <AssigmentCard/>
       <div className='pt-4'>
       <AssignmentTable/>
       </div>
    </div>
  )
}

export default Assigment
