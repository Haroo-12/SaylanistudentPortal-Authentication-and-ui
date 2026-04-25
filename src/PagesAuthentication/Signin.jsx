import React, { useContext, useState } from 'react'
import Button from '../Comonents/Button'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseClient'
import { Modecontextchange } from '../Comonents/Context/ModeContext'
import Loading from '../Comonents/Loading'



const Signin = () => {
let [password , setpassword] = useState("")
let [email ,setemail] = useState(Number)
let [loading , setloading] = useState(false)
let [error , seterror] = useState("")
let {userdata , setuserdata ,setmode} = useContext(Modecontextchange)
const navigate = useNavigate()
async function handlesignin(e){
e.preventDefault()
setloading(true)
let {data ,error} = await supabase.auth.signInWithPassword({
    password : password,
    email : email,   
})
if(error){
    seterror(error.message)
    setmode("signin")
    setloading(false)
}
else{
    setuserdata(data.session)
    navigate("/dashboard")
    setloading(true)

}
}
  return (
     <div>
      <div className='w-full'>

 
         <form action="" className='flex flex-col  justify-center items-center shadow border border-gray-300 rounded bg-white'>
    <div className='w-[90%] mt-1'>
      <label htmlFor="">Email *</label> <br />
    <input type="Email" placeholder='Email' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setemail(e.target.value)}}/>
   </div>
 
 
   <div className='w-[90%] mt-1'>
      <label htmlFor="">Password *</label> <br />
    <input type="Password" placeholder='Password' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setpassword(e.target.value)}}/>
   </div>
<div className='w-[90%]'>
<Button text="Login" type="submt" className='bg-gradient-to-r from-blue-600 to-blue-400  text-white  mt-4 w-full mb-2 px-4 py-3' onClick={(e)=>{handlesignin(e)}}/>
  <div className='w-full flex justify-center items-center flex-col'>
  {loading ? <Loading/> : <p className='text-red-500 text-center'>{error}</p>}
  
  </div>
</div>

    </form> 
    
   
      </div>
    </div>
  )
}

export default Signin
