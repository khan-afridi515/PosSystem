import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const EmpDetail = ({personalData, setempitem}) => {

  const change = useNavigate();
  const sit = useRef();

  const [mode , setMode] = useState(false);

  const empInfo = [
    {
      Date : "10 January",
      salary : "20000",
      advanced : "10000",
    },
    {
      Date : "12 February",
      salary : "35000",
      advanced : "15000",
    }
  ]

  useEffect(()=>{

      const stored = localStorage.getItem("selectedEmp");
      if(stored) setempitem(JSON.parse(stored));
      console.log("These are stored Items", stored);
    
  }, [setempitem])
  
  if (!personalData) {
    return <div className="text-center text-gray-500 mt-10">Loading employee details...</div>;
  }

function explore(){
  setMode(true);
  sit.current.style.display = "block"
}

function back(){
  setMode(false);
  sit.current.style.display = "none"
}

  return (
    <div className='my-15 px-8 relative '>
      {/* <div className='w-140 blur-xs'> */}
      <div className={mode ? 'w-140 blur-xs':'w-140'}>
        <div className='w-full flex justify-between'>
            <div className='w-full flex gap-1'>
                <h1 className='text-3xl font-bold text-[rgba(225,192,87,1)] font-[400]'>{personalData.Fullname}</h1>
                <p className='text-xl text-[rgba(65,97,65,1)] '><span className='text-3xl'>(</span>{personalData.Roles}<span className='text-3xl'>)</span></p>
            </div>
            <Link to="/employ"><img src="employ/back.png" className="w-8 h-8 mt-1" alt="" /></Link>
        </div>
        <div className='mt-10 py-6 px-8 bg-[rgba(225,192,87,1)] w-full flex justify-between rounded-tr-md rounded-tl-md'>
            <div className='flex gap-1'>
                <img src="employ/Ellipse 16.png" className="w-1 h-1 mt-1.5" alt="" />
                <p className='font-bold text-[10px] text-white' >Employee ID:</p>
                <p className='text-[10px] text-white'>001</p>
            </div>

            <div className='flex gap-1'>
            <img src="employ/Ellipse 16.png" className="w-1 h-1 mt-1.5" alt="" />
                <p className='font-bold text-[10px] text-white'>Employee Name:</p>
                <p className='text-[10px] text-white'>{personalData.Fullname}</p>
            </div>

            <div className='flex gap-1'>
            <img src="employ/Ellipse 16.png" className="w-1 h-1 mt-1.5" alt="" />
                <p className='font-bold text-[10px] text-white'>Role:</p>
                <p className='text-[10px] text-white'>{personalData.Roles}</p>
            </div>
        </div>

        <div className='w-full py-3 border border-1 border-[rgba(225,192,87,1)]'>
           <table className='w-full '>
            <thead className='w-full'>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Date</td>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Salary/Month</td>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Advanced Recieved</td>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Remaining Salary</td>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Total</td>
              <td className=' py-1 px-2 text-center text-[11px] font-bold'>Details</td>
            </thead>
            {
              empInfo.map((emp1)=>{
                return(
                  <tbody className='w-full'>
                <td className='py-1 px-2 text-center text-[12px]'>{emp1.Date}</td>
                <td className='py-1 px-2 text-center text-[12px]'>{emp1.salary}</td>
                <td className='py-1 px-2 text-center text-[12px]'>{emp1.advanced}</td>
                <td className='py-1 px-2 text-center text-[12px]'>{emp1.salary-emp1.advanced}</td>
                <td className='py-1 px-2 text-center text-[12px]'>{emp1.salary-emp1.advanced}</td>
                <td  className='px-2 text-[12px] '><button className='px-2 py-1 rounded-2xl border border-1 border-[rgba(235,202,97,1)] text-[10px] text-black cursor-pointer' onClick={explore}>View Details</button></td>
              </tbody>
                )
                
              })
            }
            
           </table>
            

        </div>
      </div>

      <div ref={sit} className='hidden flex flex-col gap-5 p-3 shadow-xl bg-white w-115 rounded-lg absolute top-30 left-25'>
        <div className='flex justify-between'>
            <p className='font-bold'>January-2023</p>
            <img src="employ/back.png" onClick={back} className="w-8 h-8 mt-1 cursor-pointer" alt="" />
        </div>

        <div className='w-[95%] '>
          <table className='w-full'>
            <thead>
              <th className='border border-0 border-[rgba(235,202,97,1)]'>Date</th>
              <th className='border border-0 border-[rgba(235,202,97,1)]'>Advanced recieved</th>
              <th className='border border-0 border-[rgba(235,202,97,1)]'>Reason</th>
            </thead>
            <tbody>
              <td className='border border-0 border-[rgba(235,202,97,1)] text-center p-2'>10 January 2021</td>
              <td className='border border-0 border-[rgba(235,202,97,1)] text-center p-2'>15000</td>
              <td className='border border-0 border-[rgba(235,202,97,1)] text-center p-2'>Mother sickness</td>
            </tbody>
          </table>
        </div>

        <div className='flex justify-between w-full items-start'>
          <button className='px-2  rounded-xl bg-[rgba(235,202,97,1)] self-end'>Add now</button>
          <div className='flex flex-col gap-1'>
            <p className='font-bold'>Total</p>
            <p>15000</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default EmpDetail
