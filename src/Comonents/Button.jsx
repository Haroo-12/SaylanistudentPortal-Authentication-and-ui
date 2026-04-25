import React from 'react'

const Button = ({text , className="" , onClick , type="button"}) => {
  return (
    <div>
        <button type={type} onClick={onClick} className ={`  cursor-pointer  font-bold rounded border border-gray-400 ${className}`} >
            {text}
            </button>
     
    </div>
  )
}

export default Button
