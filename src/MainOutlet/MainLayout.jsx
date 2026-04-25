import React from 'react'
import Sidebar from '../UserDashboard/Sidebar'
import { Outlet } from 'react-router-dom'
import DashboardNav from '../DashboardComponents/DashboardNav'
const MainLayout = () => {
  return (
    <div className='flex h-screen'>

      {/* <div className='w-[100%] hidden sm:w-[100%]  lg:flex  lg:w-[15%] bg-gray-100 shadow sm:hidden '> */}
        <Sidebar/>
      {/* </div> */}
      <div className='flex-1 p-4 bg-white overflow-x-auto  '>
        <DashboardNav/>
<Outlet/>
      </div>
    </div>
  )
}

export default MainLayout
