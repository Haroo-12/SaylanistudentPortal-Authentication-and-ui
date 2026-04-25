import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainPageAuth from '../PagesAuthentication/MainPageAuth'
import Dashboard from '../PagesAuthentication/Dashboard'
import MainLayout from '../MainOutlet/MainLayout'
import DashboardMain from '../Pages/DashboardMain'
import Assigment from '../Pages/Assigment'
import Attendance from '../Pages/Attendance'
import Payment from '../Pages/Payment'
import Quiz from '../Pages/Quiz'
import Progress from '../Pages/Progress'

const Routering = () => {
  const routers = createBrowserRouter([
  {
    path: "/",
    element: <MainPageAuth/>
  },
{
  path : "dashboard",
  element : <Dashboard/>,
},

{
    path: "/mainpage",
    element: <MainLayout />,   
    children: [
      { index: true, element: <DashboardMain/> },   
      { path: "assigment", element:<Assigment/>  },
      { path: "attendence", element: <Attendance/> },
      {path : "payment" , element : <Payment/>  },
      {path : "quiz" , element:<Quiz/>},
      {path : "progress" , element : <Progress/>},
    ]
  }
]);
  return (
    <div>
      <RouterProvider router={routers}/>
    </div>
  )
}

export default Routering
