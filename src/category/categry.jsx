import React, { useRef } from 'react'
import { Link } from 'react-router-dom';



const Categry = ({set, goal, setSidebar, decSidebar}) => {

  return (
    <div className='w-full bg-white relative'>
      <div className={goal ? 'block absolute top-5 left-[90%]':'hidden absolute top-3 left-[95%]'}><i onClick={set} className="fa-solid fa-circle-xmark w-20" ></i></div>
        
      <div className='w-full bg-white  py-3 lg:px-4  md:px-3 px-2 border-r-2 border-black rounded-tr-3xl rounded-br-3xl mt-6 '>
        <div className='xl:w-30 lg:w-25 md:w-20  w-15 m-auto'>
            <img src="categ/Union.png" alt=""  className='w-full'/>
        </div>
        <div className='py-6 mr-5'>
            <ul className='flex flex-col lg:gap-9 md:gap-11 gap-9 justify-center items-center '>
                <Link to="/sell"><li className='cursor-pointer lg:text-[13px] text-[12px]'onClick={setSidebar}>PURCHASE</li></Link>
                <Link to="/register"><li className='cursor-pointer lg:text-[13px] text-[12px]'onClick={decSidebar}>SALES REGISTER</li></Link>
                <Link to="/report"><li className='cursor-pointer lg:text-[13px] text-[12px]' onClick={decSidebar}>SALES REPORT</li></Link>
                <Link to="/product"><li className='cursor-pointer lg:text-[13px] text-[12px]'>PRODUCTS</li></Link>
                <Link to="/Payment"><li className='cursor-pointer lg:text-[13px] text-[12px]' onClick={setSidebar}>PAYMENTS</li></Link>
                <Link to="/employ"><li className='cursor-pointer lg:text-[13px] text-[12px]' onClick={setSidebar}>EMPLOYEES</li></Link>
            </ul>
        </div>
        <div className='pt-8 flex justify-center items-center'>
            <button className='py-2 px-10 bg-[rgba(225,192,87,1)] rounded-full text-white cursor-pointer'>Logout</button>
        </div>
      </div>
    </div>
  )
}

export default Categry
