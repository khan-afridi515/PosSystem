import React, { useRef, useState } from 'react'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function Pyment({work, setwork}) {
    const navigate = useNavigate();
    const set = useRef();
    const first = useRef();
    const [mode, setMode] = useState(false);
     const settled = ()=>{
        setwork(true);
     }

    return (
        <div
            className="relative mt-10 px-7 w-full"
            style={{ backgroundImage: "url('log/log.png')" }}
        >   

             <div className='pt-8'>
                <p className="text-[42px] font-bold text-[rgba(225,192,87,1)] ">PAYMENTS</p>
            </div>
        <div className={work ? 'blur-0 w-full':'blur-xs w-full'} ref={set}>

       

            {/* the card main */}

            <div className="relative flex flex-row items-start  justify-center w-[65%] sm:h-[400px] h-[700px] bg-white mt-8 p-8 border border-[rgba(235,202,97,1)] rounded-md">
                {/* card 1 */}
                <div className='flex sm:flex-row flex-col sm:justify-start justify-center flex-wrap lg:gap-12 gap-9 w-full'>

                    <Link to="/PaymentDet" className='md:w-[26%] sm:w-[45%] w-[90%] '><div className="flex gap-2 mt-8 bg-[#EBCA61] h-[80px] rounded-xl items-center justify-center">

                        <img src="payment/Ellipse.png" className="h-[40px] w-[40px]" alt="" />
                        <p className='text-[16px] font-bold text-[rgba(255,255,255,1)]'>DUES</p>


                    </div></Link>

                    {/* card 2 */}
                    <Link to="/history" className='md:w-[26%] sm:w-[45%] w-[90%] '><div className="flex gap-2 mt-8 bg-[#EBCA61] h-[80px] rounded-xl items-center justify-center">
                        <img src="payment/Ellipsetwo.png" className="h-[40px] w-[40px]" alt="" />
                        <p className='text-[16px] font-bold text-[rgba(255,255,255,1)]'>HISTOREY</p>
                    </div></Link>

                    {/* card 3 */}
                    <Link to="/expense" className='md:w-[26%] sm:w-[45%] w-[90%] '><div className="flex gap-2 mt-8 bg-[#EBCA61] h-[80px]  rounded-xl items-center justify-center">
                        <img src="payment/Ellipsethree.png" className="h-[40px] w-[40px]" alt="" />
                        <p className='text-[16px] font-bold text-[rgba(255,255,255,1)]'>EXPENCES</p>
                    </div></Link>

                    {/* card 4 */}
                    <div className="flex  md:mt-0 sm:mt-8 mt-0 gap-2 bg-[#EBCA61] md:w-[26%] sm:w-[45%] w-[90%] h-[80px]  rounded-xl items-center justify-center"
                       >
                        <img src="payment/Elippsefour.png" className="h-[40px] w-[40px]" alt="" />
                        <p className='text-[16px] font-bold text-[rgba(255,255,255,1)]'>SALES</p>
                    </div>

                </div>
            </div>

        </div>
            




            <div className={work ? 'hidden absolute top-50 left-[10%] bg-white rounded-md border border-1 border-black':'absolute top-50 left-[25%] bg-white rounded-md shadow-xl'} ref={first}>

            <div className='relative py-1 px-5  flex flex-col justify-center items-center gap-8 w-60'>
                <div>
                    <h1 className='text-[12px] font-bold'>Login to Payments</h1>
                </div>
                <div className='flex flex-col gap-4 w-full'>
                    <div className='flex gap-6 w-full'>
                        <label htmlFor="" className='text-[11px] w-[20%] mt-1'>Username</label>
                        <input type="text" placeholder="Enter username here" className='px-2 border border-1 border-black outline-none text-[10px] w-[75%] rounded-xl' />
                    </div>
                    <div className='flex gap-6 w-full'>
                        <label htmlFor="" className='text-[11px] w-[20%] mt-1'>Password</label>
                        <input type="text" placeholder="Enter password here" className='px-2 border border-1 border-black outline-none text-[10px] w-[75%] rounded-xl' />
                    </div>
                    
                    
                </div>
                <div>
                    <button className='text-[10px] py-0.5 rounded-xl px-5 text-white bg-[#EBCA61] cursor-pointer' onClick={settled}>Login</button>
                </div>
                <img src="cross.png" alt=""  className='absolute w-6 h-6 top-0.5 right-1'/>
            </div>

            </div>
            
        </div>
    );
}















































































//   da card.jsx comonents de kha