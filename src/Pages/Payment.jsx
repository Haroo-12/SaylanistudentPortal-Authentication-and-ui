import React from 'react'

const Payment = () => {
    const feeData = [
  {
    month: "Apr 2026",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "08-Apr-2026",
    voucherId: "202604498784",
    status: "paid"
  },
  {
    month: "Mar 2026",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "09-Apr-2026",
    voucherId: "202603498784",
    status: "paid"
  },
  {
    month: "Feb 2026",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "12-Feb-2026",
    voucherId: "202602498784",
    status: "paid"
  },
  {
    month: "Jan 2026",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "17-Jan-2026",
    voucherId: "202601498784",
    status: "paid"
  },
  {
    month: "Dec 2025",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "16-Dec-2025",
    voucherId: "202512498784",
    status: "paid"
  },
  {
    month: "Nov 2025",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "13-Nov-2025",
    voucherId: "202511498784",
    status: "paid"
  },
  {
    month: "Oct 2025",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "14-Oct-2025",
    voucherId: "202510498784",
    status: "paid"
  },
  {
    month: "Sep 2025",
    amount: "Rs: 1000 /-",
    type: "Monthly",
    dueDate: "13-Sep-2025",
    voucherId: "202509498784",
    status: "paid"
  }
];
  return (
    <div className='mt-3'>
      <div className='bg-blue-100 text-blue-800  rounded-xl flex justify-between '>
        <div className='flex flex-col gap-2 px-5 py-3'>
      To pay your fee via JazzCash, follow these steps:
 <p> 1 Open JazzCash app</p>
 <p>2 Click on More</p>
<p>3 Go to Education tab </p>
<p>4 Click Universities </p>
<p>5 Select Saylani Education from the list </p>
<p>6 Paste your Voucher ID </p>
<p>7 Pay your fee </p>
        </div>
<div className='w-[30%]  hidden lg:flex justify-center items-center'>
    <video 
  src="https://saylanitech.s3.ap-southeast-1.amazonaws.com/Saylani-jazzcash-guide_2_2.mp4" 
  controls 
  className="rounded-lg border border-blue-200 mx-auto"
  style={{ aspectRatio: "9 / 16", width: "130px" }}
></video>
</div>
      </div>
  <div className="w-full overflow-x-auto pt-3">   
        <div className='min-w-[700px] w-full rounded-xl border border-gray-100 bg-white shadow'>
            <div className='w-[100%]  flex justify-center bg-gray-100 rounded-xl'>
<span className='w-[15%] px-3 py-2 '>Month</span>
<span className='w-[15%]  px-3 py-2'>Amount</span>
<span className='w-[15%] px-3 py-2 '>Type</span>
<span className='w-[20%] px-3 py-2'>Due Date</span>
<span className='w-[25%] px-3 py-2 '>Voucher Id</span>
<span className='w-[10%] px-3 py-2 '>Status</span>

            </div>
            {
                feeData.map((item , index)=>{
                    return(
                        <>
             <div className='w-full  py-4 border-t border-gray-300 flex justify-center item-center' key={index}>
<span className='w-[15%] px-3 py-2'>{item.month}</span>
<span className='w-[15%] px-3 py-2'>{item.amount}</span>
<span className='w-[15%] px-3 py-2'>{item.type}</span>
<span className='w-[20%] px-3 py-2'>{item.dueDate}</span>
<span className='w-[25%] px-3 py-2'>{item.voucherId}</span>
<span className='w-[10%] px-3 py-2'>
    <button className='px-3 py-1 bg-green-100 rounded'>Paid</button>
</span>

            </div>
                        </>
                    )
                })
            }

            
            </div>
            {/* row */}
  
        
      </div>
     </div>
  )
}

export default Payment
