import React, { useRef } from 'react'
import { employData } from './employ';
import { Link } from 'react-router-dom';

employData
const Employe = ({sentdata}) => {

  const opc = useRef();
  const fom = useRef();
  const load = useRef();
  const added = useRef();

  function visible(){
      opc.current.style.opacity = "0.2";
      fom.current.style.display = "block";
  }

  function hide(){
      opc.current.style.opacity = "1";
      fom.current.style.display = "none";
  }


  function handlePut(e){
      e.preventDefault();
      load.current.style.display = "block";
     setTimeout(()=>{
      load.current.style.display = "none";
      added.current.style.display = "block";

      setTimeout(()=>{
        added.current.style.display = "none";
        opc.current.style.opacity = "1"
      }, 2000)
     }, 2000)
    
     fom.current.style.display = "none";
  }

  return (
    <div className='relative lg:w-[80%] w-[100%]'>
      <div className='mt-10 px-7 w-full' ref={opc}>
        <div>
            <h1 className='text-[42px] font-bold text-[rgba(225,192,87,1)]'>EMPLOYEES</h1>
        </div>
        <div className='py-10 w-full'>

       
        <div className='border border-[rgba(225,192,87,1)] border-1 py-2 px-3  w-full flex gap-2'>
            <button className='text-[rgba(225,192,87,1)] border-none w-[3%] flex justify-center items-center text-left'><img src="icon/search.svg" className='w-[90%] text-[rgba(225,192,87,1)]' alt="" /></button>
            <input type="text" className='w-[80%] px-2 outline-none border-none text-md' placeholder="Search for a specific report"/>
        </div>

         <div className='py-3 w-full'>
          <table className='w-full'>
            <thead className='w-full'>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Employee ID</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Full Name</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Contact No</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Roles</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Working Hours</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Actions</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-2 text-[11px] font-bold '>Employee Details</td>
            </thead>

            {
              employData.map((emp, index)=>{
                return(

              <tr className='w-[100%]'>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[11px] '>00{index+1}</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[11px] '>{emp.Fullname}</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[11px] '>{emp.ContactNo}</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[11px] '>{emp.Roles}</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[11px] '>{emp.Timing}</td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-2 px-3 text-[11px] flex gap-1'>
                <button className='text-[10px] px-2 bg-gray-400 text-white rounded-2xl cursor-pointer' onClick={visible}>Update</button>
                <img src="delete.png" className='w-5 h-5' alt="" />
              </td>
              <td  className='border border-1 border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '><Link to="/empdetail"><button className='px-2 py-1 rounded-2xl border border-1 border-[rgba(235,202,97,1)] text-[10px] text-black cursor-pointer' onClick={()=>sentdata(emp)}>View Details</button></Link></td>
              
              
            </tr>

                )
              })
            }
            

          </table>
         </div>

        </div>
        <div className='py-1 px-4 border border border-[rgba(225,192,87,1)] md:w-[40%] sm:w-[60%] w-[90%] m-auto'>
          <div className='flex justify-between'>
            <img src="icon/LFT ICON (1).png"  className="w-4 h-4" alt="" />
            <div className='flex gap-1'>
              <p className='text-[rgba(225,192,87,1)] text-[11px]'>1</p>
              <p className='text-[rgba(225,192,87,1)] text-[11px]'>2</p>
              <p className='text-[rgba(225,192,87,1)] text-[11px]'>3</p>
              <p className='text-[rgba(225,192,87,1)] text-[11px]'>4</p>
              <p className='text-[rgba(225,192,87,1)] text-[11px]'>5</p>
            </div>
            <img src="icon/LFT ICON.png" className="w-4 h-4" alt="" />
          </div>
        </div>
      </div>

      <div className='absolute top-60 left-78 hidden shadow-[0_0_15px_rgba(0,0,0,0.3)] bg-white rounded-xl w-65' ref={fom}>
        <form className='px-3 py-2' onSubmit={handlePut}>
            <h1 className='text-center text-sm font-bold'>Update Product</h1>
            <div className='relative py-2 flex gap-1 flex-col'>
            <div className='flex justify-between'>
                <label htmlFor="" className='text-[10px] w-[40%] mt-1'>Product Name</label>
                <input type="text" className='w-[58%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl'/>
            </div>
            <div className='flex justify-between'>
            <label htmlFor="" className='text-[10px] w-[40%] mt-1'>Category</label>
            {/* <input type="text" /> */}
            <select  className='w-[58%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl'>
                   <option value="">Select Category</option>
                   <option value="clothes">Clothes</option>
                   <option value="phones">Phones</option>
                   <option value="watches">Watches</option>
                   <option value="glasses">Glasses</option>
            </select>
            </div>
            <div className='flex gap-1 justify-between w-full'>
                <div className='w-[49%] flex gap-1'>
                <label htmlFor="" className='w-[44%] text-[10px]'>Retail Price</label>
                <input type="text" className='w-[46%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl' />
                </div>
                <div className='w-[49%] flex justify-between gap-1'>
                <label htmlFor="" className='w-[44%] text-[10px]'>Quantity</label>
                <input type="text" className='w-[46%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[p1x] rounded-xl' />
                </div>
            </div>

            <div className='flex gap-1 w-full'>
                <div className='w-[49%] flex gap-1'>
                <label htmlFor="" className='w-[44%] text-[10px]'>Sale Price</label>
                <input type="text" className='w-[46%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl' />
                </div>
                <div className='w-[49%] flex gap-1'>
                <label htmlFor="" className='w-[55%] text-[10px]'>Product Code</label>
                <img src="barcode.png" className='w-[40%]  border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl'></img>
                </div>
            
            </div>
            <div className='flex gap-3'>
                <label htmlFor="" className='text-[10px]'>Margin</label>
                <p className='bg-gray-500 text-white outline-none text-[9px] px-2 py-[1px] rounded-xl'>100 PKR</p>
            </div>
           <img src="cross.png" alt="" className='absolute bottom-31 left-54 h-5 w-5 cursor-pointer' onClick={hide} />
            
            </div>

            <div className='flex justify-center items-center mt-2'>
                <button type="submit" className='text-[10px] px-6 py-[1px] rounded-xl bg-[rgba(225,192,87,1)] text-white cursor-pointer'>Done</button>
            </div>
        </form>
      </div>

      <div className='absolute hidden top-65 left-78 w-60 h-30' ref={load}>
        <img src="LOADING.png" className="w-full h-full" alt="" />
      </div>

      <div className='absolute hidden top-65 left-78 w-60 h-30' ref={added}>
        <img src="PRODUCT ADDED.png" className="w-full h-full" alt="" />
      </div>

    </div>
  )
}

export default Employe
