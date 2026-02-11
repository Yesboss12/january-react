import React from 'react'

export const ButtonIncrement = ({ props }) => {
    console.log(props);
    
  return (
    <div>
        <button className='button' onClick={props}>Add</button>
    </div>
  )
}

export default ButtonIncrement
