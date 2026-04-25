import React, {  useContext, useState } from 'react'
import Button from '../Comonents/Button'
import { supabase } from '../SupabaseClient'
// import { Modecontextchange } from '../Comonents/Context/ModeContext'
import { Loader } from 'lucide-react'
import Loading from '../Comonents/Loading'
import { Modecontextchange } from '../Comonents/Context/ModeContext'

const Signup = () => {
    const {mode , setmode ,userdata , setuserdata , image , setimage} = useContext(Modecontextchange)
    
   let [name , setname] = useState("")
   let [password , setpassword] = useState("")
   let [cnic , setcnic] = useState("")
   let [email , setemail] = useState("")
   let [error , seterror] = useState("")
   let [loading , setloading] = useState(false)
async function handleSignup(e) {
  e.preventDefault()
  setloading(true)
  seterror("")

  // 1️⃣ Signup
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        cnic
      }
    }
  })

  if (error) {
    seterror(error.message)
    setloading(false)
    return
  }

  const user = data?.user

  if (!user) {
    seterror("User not created")
    setloading(false)
    return
  }

  let imageUrl = null

  // 2️⃣ Image upload (same place)
  if (image) {
    const fileExt = image.name.split('.').pop()
    const filePath = `${user.id}.${fileExt}`

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, image, { upsert: true })

    if (uploadError) {
      seterror(uploadError.message)
      setloading(false)
      return
    }

    const { data: publicData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath)

    imageUrl = publicData.publicUrl
  }

  // 3️⃣ Update user (same flow)
  if (imageUrl) {
    await supabase.auth.updateUser({
      data: { avatar: imageUrl }
    })
  }

  // done
  setmode("signin")
  setloading(false)
}
  return (
   <>
 <div>
      <div className='w-full '>

    <form onSubmit={handleSignup} action="" className='flex flex-col w-full justify-center items-center shadow border border-gray-300 rounded bg-white'>
    <div className='lg:w-[90%] w-full mt-1 pt-5'>
        <h1 className='text-xl font-bold'>Create Password</h1>
    <p className='font-normal p-2'>Kindly provide the CNIC number and DOB used during SMIT course registration.</p>
    </div>
    <div className='flex flex-col w-[90%] mt-1'>
        <label htmlFor="">Cnic *</label>
    <input type="number" placeholder='Cnic' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setcnic(e.target.value)}}/>
    </div>
    <div className='w-[90%] mt-1'>
      <label htmlFor="">Email *</label> <br />
    <input type="Email" placeholder='Email' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setemail(e.target.value)}}/>
   </div>
   <div className='w-[90%] mt-1'>
      <label htmlFor="">Name *</label> <br />
    <input type="text" placeholder='Name' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setname(e.target.value)}}/>
   </div>
   <div className='w-[90%] mt-1'>
      <label htmlFor="">Password *</label> <br />
    <input type="Password" placeholder='Password' required className='px-4 py-3 font-bold rounded border border-gray-400 w-full' onChange={(e)=>{setpassword(e.target.value)}}/>
   </div>
     <div className='w-[90%] mt-1'>
      <label htmlFor="">Image *</label> <br />
     <input type="file" accept='image/*'required className="rounded border-2 py-3 px-2 m-1 w-[100%] " onChange={(e)=>setimage(e.target.files[0])} />
     </div>
<div className='w-[90%]'>
<Button text="submit" type="submit" className='bg-gradient-to-r from-blue-600 to-blue-400 text-white  mt-4 w-full mb-2 px-4 py-3'/>

  <div className='w-full flex justify-center items-center flex-col'>
  {loading ? <Loading/> : <p className='text-red-500 text-center'>{error}</p>}
  
  </div>

</div>
    </form>
      </div>
    </div>
   
   </>
  )
}

export default Signup
