import React from 'react'
import QuizTable from '../QuizComponent/QuizTable'

const Quiz = () => {
  return (
<div className='mt-4'>
    <div className='bg-gray-50 shadow border border-gray-200 rounded-xl '>
      <div className='pt-2 pb-2 px-5'>
<p className='py-1 px-2 text-xl font-bold'>Important Information</p>
<div className='px-10'>
    <li className='py-1 '>Once started, quizzes must be completed in one session</li>
<li className='py-1 '>Switching tabs or leaving the window will be recorded</li>
<li className='py-1 '>Ensure you have a stable internet connection</li>
<li className='py-1 '>The quiz will open in fullscreen mode</li>
</div>

      </div>

    </div>
    <div className='mt-3'>
<QuizTable/>
</div>
</div>
  )
}

export default Quiz
