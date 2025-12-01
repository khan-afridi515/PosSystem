import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'



const Welcome = () => {

  const move = useNavigate();
  const [mode, setMode] = useState();

  useEffect(()=>{
    const timer = setTimeout(()=>{
      move('/sell')
    }, 3000)

    return () => clearTimeout(timer)
  }, [move])

  useEffect(()=>{
    setTimeout(()=>{
      setMode(true);
    }, 1000)
  }, [])
  
  return (
    <div>
      {mode && <div className="w-full h-screen flex items-center justify-center "
            style={{ backgroundImage: "url('log/log.png')" }} >
            <div className='flex-col'>
                <div>

                    <p className='text-4xl font-bold'>Welcome To</p>
                </div>

                <div className='pt-7'>
                    <p className='text-5xl font-bold text-[#EBCA61]'>POS SYSTEM</p>
                </div>

                <div className='pt-3 '>
                    <p className='[letter-spacing:0.7em]'>innovative Architeacture <br /> your business</p>


                </div>
            </div>



        </div>}
    </div>
  )
}

export default Welcome










