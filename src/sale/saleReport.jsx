import React from 'react'
import { saleReport } from './saleR'

const Report = () => {

  
  return (
    <div className='w-full'>
      <div className='mt-10 px-7 w-full'>
        <div>
            <h1 className='text-[42px] font-bold text-[rgba(225,192,87,1)]'>SALES REPORT</h1>
        </div>
        <div className='py-10 w-full'>

       
        <div className='border border-[rgba(225,192,87,1)] border-1 py-2 px-3  w-full flex gap-2'>
            <button className='text-[rgba(225,192,87,1)] border-none w-[3%] flex justify-center items-center text-left'><img src="icon/search.svg" className='w-[70%] text-[rgba(225,192,87,1)]' alt="" /></button>
            <input type="text" className='w-[80%] px-2 outline-none border-none text-md' placeholder="Search for a specific report"/>
        </div>

         <div className='py-3 w-full'>
          <table className='w-full border-collapse border border-[rgba(225,192,87,1)]'>
            <thead className='w-full'>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>S.No</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Product Name</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Product Code</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Retail Price</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Sale Price</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Discounted Price</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Product Margin</td>
            </thead>

            {
              saleReport.map((product, index)=>{
                return(

              <tr className='w-[100%]'>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{index}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.ProductName}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '><img src="barcode.png" className='w-10' alt="" /></td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.RetailPrice} PKR</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.salePrice} PKR</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>1000 PKR</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.Margin} PKR</td>
              
              
            </tr>

                )
              })
            }
            

          </table>
         </div>

        </div>
        <div className='py-1 px-4 border border border-[rgba(225,192,87,1)] w-[40%] m-auto'>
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
    </div>
  )
}

export default Report
