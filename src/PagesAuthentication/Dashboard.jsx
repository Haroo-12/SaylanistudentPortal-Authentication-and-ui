import React, { useContext } from 'react'
import { Modecontextchange } from '../Comonents/Context/ModeContext'
import FirstNavbar from '../UserDashboard/FirstNavbor'
import Button from '../Comonents/Button'
import { useNavigate } from 'react-router-dom'
import Loading from '../Comonents/Loading'
import DashboardMainCard from '../Comonents/DashboardMainCard'

const Dashboard = () => {
const navigate = useNavigate()
    let {userdata , setuserdata} = useContext(Modecontextchange)
    console.log(userdata?.user?.user_metadata?.name)

  return (
    <div className='w-full'>
        <FirstNavbar/>
      <DashboardMainCard className='mt-10 mx-7' classNametwo='hidden' classNamethree="hidden"/>
    </div>
  )
}

export default Dashboard
