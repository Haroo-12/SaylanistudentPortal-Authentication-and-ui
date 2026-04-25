import React from 'react'

const Tableing = () => {
    const attendanceData = [
  { class: 1, date: "Wed, Apr 1, 2026", status: "absent" },
  { class: 2, date: "Mon, Apr 6, 2026", status: "absent" },
  { class: 3, date: "Wed, Apr 8, 2026", status: "present" },
  { class: 4, date: "Sat, Apr 11, 2026", status: "present" },
  { class: 5, date: "Mon, Apr 13, 2026", status: "present" },
  { class: 6, date: "Wed, Apr 15, 2026", status: "absent" },
  { class: 7, date: "Sat, Apr 18, 2026", status: "present" },
  { class: 8, date: "Mon, Apr 20, 2026", status: "present" },
  { class: 9, date: "Wed, Apr 22, 2026", status: "absent" },
  { class: 10, date: "Sat, Apr 25, 2026", status: "present" }
];
  return (
    <div className='pt-3 bg-white border border-gray-100 rounded-xl'>
        <div className="w-full flex justify-between">
            <h1 className='text-2xl py-2 px-4 font-bold'>Attendence Details</h1>
            <select name="" id="" className='px-4 py-3 border border-gray-300 rounded-xl my-2 mx-4'>
                <option value="">Apr 2026</option>
                <option value="">May 2026</option>
                <option value="">jun 2026</option>
            </select>
        </div>
<div className="w-full bg-white rounded-xl shadow border border-gray-200 overflow-hidden">

  {/* Header */}
  <div className="flex px-6 py-3 bg-gray-100 text-gray-500 font-semibold">
    <span className="w-[15%]">Class</span>
    <span className="w-[55%]">Date</span>
    <span className="w-[30%] text-right">Status</span>
  </div>

  {/* Row 1 */}
 {
    attendanceData.map((items ,index)=>{
        return(
            <>
             <div className="flex items-center px-6 py-4 border-t border-gray-300 hover:bg-gray-50 transition" key={index}>
    
    <p className="w-[15%]">{items.class}</p>
    <p className="w-[55%]">{items.date}</p>

    <div className="w-[30%] flex justify-end">
      <span className={` ${items.status === "present" ? "bg-green-100 text-green-600 " : "bg-red-100 text-red-600"} px-3 py-1 rounded-full text-sm`}>
        {items.status.toUpperCase()}
      </span>
    </div>

  </div>
            </>
        )
    })
 }

  {/* Row 2 */}


</div>
    </div>
  )
}

export default Tableing
