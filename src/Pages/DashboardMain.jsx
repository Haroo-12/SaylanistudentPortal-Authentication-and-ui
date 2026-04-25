import React from 'react'
import DashboardNav from '../DashboardComponents/DashboardNav'
import { Clock8 , GraduationCap } from 'lucide-react';
import DashboardCard from '../DashboardComponents/DashboardCard';
import DashboardMainCard from '../Comonents/DashboardMainCard';

const DashboardMain = () => {

  return (
    <div>
{/* nav */}
<div className='w-full  flex pt-5'>
<DashboardCard/>
</div>

<div className='w-full pt-3'>
  <p className='font-bold py-3'>Active Course</p>

<DashboardMainCard className='lg:w-[65%] mx-0' />
  <p className='font-bold text-xl py-3'>Fee</p>
<div className="w-full mt-2 flex justify-center">
  
  {/* scroll wrapper */}
  <div className="w-full overflow-x-auto">
    
    <table className="min-w-[700px] lg:min-w-0 lg:w-[65%] w-full bg-white shadow border border-gray-300 rounded-xl overflow-hidden">
      
      {/* Header */}
      <thead className="bg-gray-100">
        <tr className="text-left">
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Month</th>
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Amount</th>
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Type</th>
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Due Date</th>
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Voucher Id</th>
          <th className="p-3 text-gray-500 font-semibold whitespace-nowrap">Status</th>
        </tr>
      </thead>

      {/* Body */}
      <tbody>
        <tr className="border-t border-gray-300 hover:bg-gray-50 transition">
          <td className="p-3 font-medium whitespace-nowrap">Apr 2026</td>
          <td className="p-3 whitespace-nowrap">Rs: 1000 /-</td>
          <td className="p-3 capitalize whitespace-nowrap">monthly</td>
          <td className="p-3 whitespace-nowrap">08-Apr-2026</td>
          <td className="p-3 whitespace-nowrap">202604498784</td>
          <td className="p-3 whitespace-nowrap">
            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              Paid
            </span>
          </td>
        </tr>
      </tbody>

    </table>

  </div>
</div>
</div>
    </div>
  )
}

export default DashboardMain
