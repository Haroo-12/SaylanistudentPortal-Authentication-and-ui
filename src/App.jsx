import React from 'react'
import Routering from './Routering/Routering'
import MainPageAuth from './PagesAuthentication/MainPageAuth'
import ModeContext from './Comonents/Context/ModeContext'

const App = () => {
  return (
    <div>
      <ModeContext>
    <Routering/>
      </ModeContext>
    </div>
  )
}

export default App
