import React from 'react'
import AttendenceCard from '../AttendenceComponents/AttendenceCard'
import Percentage from '../AttendenceComponents/Percentage'
import Tableing from '../AttendenceComponents/Tableing'

const Attendance = () => {
  return (
    <div className='pt-5 '>
      <AttendenceCard/>
      <div>
      <Percentage/>
      </div>
      <div className='pt-3'>
        <Tableing/>
      </div>
    </div>
  )
}

export default Attendance
