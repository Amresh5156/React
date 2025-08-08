import React, { useEffect, useState } from 'react'

const ResizeWindow = () => {

    const [windowSize, setwindowSize] = useState(window.innerWidth)

    useEffect(()=>{
        const handlesize = () => setwindowSize(window.innerWidth)
        window.addEventListener('resize', handlesize)

        return() => {
            window.removeEventListener('resize',handlesize)
        }
    },[])
    

  return (
    <div>
        <h1>Window width: {windowSize}px</h1>
    </div>
  )
}

export default ResizeWindow