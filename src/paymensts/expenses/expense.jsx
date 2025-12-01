import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Expense = () => {

    const [settle, setSettle] = useState(false);
    const [load, setLoad] = useState(false);
    const [complete, setComplete] = useState(false);

    const openForm = () => {
        setSettle(true);
    }

    const finish = () =>{
        setLoad(true);
        setTimeout(()=>{
            setComplete(true);
            setLoad(false);
            setTimeout(()=>{
                setSettle(false);
                setComplete(false);
            }, 2000)
        }, 2000)
    }


  return (
    <div className='relative w-full flex flex-col gap-10 mt-30 sm:ml-20 ml-4'>
      <div className={settle ? 'blur-sm md:w-[45%] sm:w-[70%] w-[90%] border border-1 border-[rgba(225,192,87,1)] px-2 py-2':' md:w-[45%] sm:w-[70%] w-[90%] border border-1 border-[rgba(225,192,87,1)] px-2 py-2'}>
        <div className='flex justify-between'>
            <h2 className='text-xl font-bold text-[rgba(225,192,87,1)]'>SHOP EXPENSES</h2>
            <Link to="/Payment"><img src="icon/back2.png" className='w-8' alt="" /></Link>
        </div>
        <div className='px-3 py-3 border border-[rgba(225,192,87,1)] flex flex-col gap-2 w-[60%] mt-6 m-auto'>
            <div className='flex justify-between'>
                <p>Shop Rent</p>
                <div className='flex gap-3'>
                <p>1200 PKR</p>
                <i className="fa-solid fa-pencil mt-1 md:text-[13px] text-[11px] cursor-pointer" ></i>
                </div>
                
            </div>
            <div className='flex justify-between'>
                <p>Electricity Bill</p>
                <div className='flex gap-3'>
                <p>2000 PKR</p>
                <i className="fa-solid fa-pencil mt-1 md:text-[13px] text-[11px] cursor-pointer" ></i>
                </div>
            </div>
            <div className='flex justify-between'>
                <p>Per Employ Pay(6)</p>
                <div className='flex gap-3'>
                <p>3000 PKR</p>
                <i className="fa-solid fa-pencil mt-1 md:text-[13px] text-[11px] cursor-pointer" ></i>
                </div>
            </div>
            <div className='flex justify-between'>
                <p>GST Taxes</p>
                <div className='flex gap-3'>
                <p>5000 PKR</p>
                <i className="fa-solid fa-pencil mt-1 md:text-[13px] text-[11px] cursor-pointer" ></i>
                </div>
            </div>
            <div className='flex justify-center items-center w-19 m-auto mt-2'>
                <button className='text-[13px] text-white w-full px-2 py-[2px] bg-[rgba(65,97,65,0.8)] rounded-full border border-[rgba(65,97,65,1)]'>Total</button>
            </div>

        </div>

        <div onClick={openForm} className='w-30 my-2 rounded-full flex justify-center items-center bg-[rgba(225,192,87,1)] py-1 m-auto'>
            <button className='text-[11px] text-white cursor-pointer'>Add Shop Expense</button>
        </div>
      </div>

      <div className={settle ? 'absolute bg-white w-full top-20 sm:left-20 left-0 block':'absolute bg-white w-full top-20 sm:left-20 left-4 hidden'}>
        
      <div className={load || complete? 'relative md:w-[30%] sm:w-[50%] w-[85%] blur-sm border border-[rgba(225,192,87,1)] px-8 sm:mx-8 mx-2':'relative mx-8 sm:w-[30%] sm:w-[50%] w-[85%] border border-[rgba(225,192,87,1)] px-8'}>
        <img src="cross.png" className='w-6 h-6 absolute top-0 right-1' alt="" />

        <div className='mt-10 flex justify-between'>
            <p>Shop Rent</p>
            <div className='flex border border-1 px-1'>
                <input type="text" placeholder="1000" className=' w-10 h-5 mt-[2px] outline-none text-[15px]'/>
                <p className='text-[15px]'>PKR</p>
            </div>
        </div>

        <div className='mt-3 flex justify-between'>
            <p>Electricity Bill</p>
            <div className='flex border border-1 px-1'>
                <input type="text" placeholder="1000" className=' w-10 h-5 mt-[2px] outline-none text-[15px]'/>
                <p className='text-[15px]'>PKR</p>
            </div>
        </div>

        <div className='mt-3 flex justify-between'>
            <p>Per Employ Pay(6)</p>
            <div className='flex border border-1 px-1'>
                <input type="text" placeholder="1000" className=' w-10 h-5 mt-[2px] outline-none text-[15px]'/>
                <p className='text-[15px]'>PKR</p>
            </div>
        </div>

        <div className='mt-3 flex justify-between'>
            <p>GST Taxes</p>
            <div className='flex border border-1 px-1'>
                <input type="text" placeholder="1000" className=' w-10 h-5 mt-[2px] outline-none text-[15px]'/>
                <p className='text-[15px]'>PKR</p>
            </div>
        </div>


        <div className='mt-3 flex justify-between'>
            <p>Shop Rent</p>
            <div className='flex border border-1 px-1'>
                <input type="text" placeholder="1000" className=' w-10 h-5 mt-[2px] outline-none text-[15px]'/>
                <p className='text-[15px]'>PKR</p>
            </div>
        </div>

        <div className='my-3 flex flex-col gap-2 justify-center items-center'>
            <p className='text-[15px]'>Specify Other Expenses</p>
            <input type="text" className='w-[70%] text-[10px] p-1 outline-none border border-[rgba(225,192,87,1)]' />
        </div>

        <div className='px-4 py-1 w-20 rounded-md bg-[rgba(225,192,87,1)] flex justify-center items-center m-auto mb-2 ' onClick={finish}>
            <button className='text-[13px] text-white cursor-pointer' >Done</button>
        </div>

      </div>

      </div>

      <div className={load ? 'absolute top-40 block sm:right-150 right-20':'absolute top-40 hidden right-150'}>
        <img src="LOADING.png" className='w-64 bg-white'></img>
      </div>

      <div className={complete ? 'absolute top-40 block sm:right-150 right-20':'absolute top-40 hidden right-150'}>
        <img src="PRODUCT ADDED.png" className='w-64 bg-white'></img>
      </div>
    </div>
  )
}

export default Expense
