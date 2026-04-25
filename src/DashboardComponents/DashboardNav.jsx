import React, { useContext } from 'react'
import Button from '../Comonents/Button'
import { supabase } from '../SupabaseClient'
import { Modecontextchange } from '../Comonents/Context/ModeContext'
import { useNavigate } from 'react-router-dom'

const DashboardNav = () => {
  let {userdata , setuserdata} = useContext(Modecontextchange)
  let navigate = useNavigate()
 async function handleLogout(e){
  // e.preventDefult()
  let {data , error} = await supabase.auth.signOut()
  if(!error){
setuserdata(null)
navigate("/")
  }
  else{
    alert(error.message)
  }
  }
  return (
    <div>
      <div className="text-gray-500 flex justify-between">
<div className='flex gap-3'>
    <p className='sm:hidden hidden lg:block'>Home</p>
    <span className='text-xl font-bold sm:hidden hidden lg:block'> {">"} </span>
  <h4 className='text-normal font-bold sm:hidden hidden lg:block'>Modern Web Application Development</h4>
</div>
<div>
<Button text="Logout"  className='px-4 py-2 text-white font-normal bg-black ' onClick={handleLogout}/>

</div>
</div>
    </div>
  )
}

export default DashboardNav
