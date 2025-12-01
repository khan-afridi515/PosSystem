import React from 'react'
import { saleRegister } from './sale'

const Register = () => {

  
  return (
    // <div className='lg:w-[90%] w-[100%]'>
    <div className='w-full'>
      <div className='mt-10 px-7 w-full'>
        <div>
            <h1 className='text-[42px] font-bold text-[rgba(225,192,87,1)]'>SALES REGISTER</h1>
        </div>
        <div className='py-10 w-full'>

       
        <div className='border border-[rgba(225,192,87,1)] border-1 py-2 px-3 w-full'>
            <div className='flex justify-between'>
              <div className='flex gap-1 '>
                <div>
                  <p className='md:text-md text-sm'>Month :</p>
                </div>
                <div className='text-[rgba(225,192,87,1)] text-sm flex gap-1 md:mt-1 mt-0'>
                  <img src="icon/LFT ICON (1).png" alt="" className='md:w-5 w-4  md:h-5 h-4'/>
                  <p className='md:text-md text-sm'>July</p>
                  <img src="icon/LFT ICON.png" alt="" className='md:w-5 w-4  md:h-5 h-4'/>
                </div>
              </div>
              <div className='flex gap-1'>

              <div >
                  <p className='md:text-md text-sm'>Year :</p>
                </div>
                <div className='text-[rgba(225,192,87,1)] text-sm flex gap-1 mt-1'>
                  <img src="icon/LFT ICON (1).png" alt="" className='md:w-5 w-4  md:h-5 h-4'/>
                  <p className='md:text-md text-sm'>2024</p>
                  <img src="icon/LFT ICON.png" alt="" className='md:w-5 w-4  md:h-5 h-4' />
                </div>

              </div>
            </div>
        </div>

         <div className='py-3 w-full'>
          <table className='w-full border-collapse border border-[rgba(225,192,87,1)]'>
            <thead className='w-full'>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>S.No</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Invoice No.</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Invoice Date</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Buyer's Name</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Bought Items</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Quantity</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Price</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Discount</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Total Amount</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Product Code</th>
              <th  className='border-r border-[rgba(225,192,87,1)] py-1 px-2 text-[12px] font-bold '>Delete</th>
            </thead>

            {
              saleRegister.map((product, index)=>{
                return(

              <tbody className='w-[100%]'>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{index}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.InVoiceNo}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.InvoiceData}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.BuyerName}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.BoughtItem}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.Quantity}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.Price}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.discount}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '>{product.Price*product.Quantity*(1-product.discount/100)}</td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px] '><img src="barcode.png" className='w-10 ' alt="" /></td>
              <td  className='border-r border-[rgba(225,192,87,1)] py-1 px-3 text-[12px]  '><img src="delete.png" className="w-5 " alt="" /></td>
              
            </tbody>

                )
              })
            }
            

          </table>
         </div>

        </div>
        <div className='py-1 px-4 border border border-[rgba(225,192,87,1)] sm:w-[28%] w-[70%] m-auto'>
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

export default Register
