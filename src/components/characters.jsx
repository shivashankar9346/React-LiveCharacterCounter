import React from 'react'
import { useState } from 'react'

const characters = () => {

    const [count,setCount]=useState(0)

    const handleChange=(event)=>{
        setCount(event.target.value.length)
    }

  return (
    <div className='Container'>
        <h1>Live Character Counter</h1>
        <div className='content'>
            <label htmlFor="">Type something:</label>
        <textarea type="text" placeholder='Start typing...' onChange={handleChange} />
        </div>
        <p>Character  count: {count}</p>
    </div>
  )
}

export default characters