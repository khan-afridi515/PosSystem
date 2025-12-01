import React from 'react'
import { Link, useNavigate } from 'react-router-dom'



const History = ({setwork}) => {
   const rout = useNavigate();

   const transfer = () =>{
     rout('/Payment');
     setwork(true);
   }

  return (
    <div className='w-full mt-10 px-7 min-h-screen flex justify-start sm:ml-15 ml-0 items-center bg-cover'>
        
        <div className="relative flex flex-col gap-5 sm:w-[500px] w-[400px] p-4 pb-15 bg-white  border border-[rgba(235,202,97,1)] rounded-md">
               
               <div className='w-full flex justify-between'>
                    <h1 className='text-3xl font-bold text-[rgba(235,202,97,1)]'>HISTORY</h1>
                    <img src="employ/back.png" className='w-10 cursor-pointer' onClick={transfer} alt="" />
               </div>

                <div className='flex flex-wrap justify-center items-center gap-5'>

                    <Link to="/PaymentDet"><div className="flex gap-2 mt-8 bg-[#EBCA61] w-[160px] h-[80px] px-2 rounded-xl items-center justify-center">

                        <img src="payment/elipsebook.png" className="h-[40px]" alt="" />
                        <p className='text-[14px] font-bold text-[rgba(255,255,255,1)]'>Transection History</p>


                    </div></Link>

                    {/* card 2 */}
                    <Link to="/PaymentDet"><div className="flex gap-2 mt-8 bg-[#EBCA61] w-[160px] h-[80px] px-2  rounded-xl items-center justify-center">
                        <img src="payment/elipse1.png" className="h-[40px]" alt="" />
                        <p className='text-[14px] font-bold text-[rgba(255,255,255,1)]'>Purchase History</p>
                    </div></Link>

                    

                </div>
            </div>

    </div>
  )
}

export default History
