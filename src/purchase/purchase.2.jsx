import React, { useRef, useState } from 'react'

const Sell = () => {

  const invoice = useRef();
  const dues = useRef();

  const [work, setWork] = useState(true);
  const [cashCheck, setCashCheck] = useState('');
  const [duesCheck, setDuesCheck] = useState('');
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  function send() {
    console.log("This is work")
    if (cashCheck && !duesCheck) {
      setShow2(false);
      setShow1(true);
    } else if (duesCheck && !cashCheck) {
      setShow1(false)
      setShow2(true);
    } else {
      setShow1(true);
      setShow2(true)
    }
    setWork(!work);
  }

  const myInvoice = [
    {
      productName: "Watches",
      price: "1100 PKR",
      quantity: 2
    },
    {
      productName: "Shirts",
      price: "1200 PKR",
      quantity: 3
    }
  ]

  const [mode, setMode] = useState(false);
  const [inpVal, setInpVal] = useState('');


  function shift(num) {
    console.log(num);
    setInpVal(inpVal + num);
  }

  function openColculator() {
    setMode(true);
  }

  function closeColculator() {
    setMode(false);
  }

  function finish() {
    console.log("Your item is going to finish")
    setInpVal((preVal) => preVal.toString().slice(0, -1))
  }

  function total() {
    const myVal = eval(inpVal);
    setInpVal(myVal);
  }

  return (
    <div className='w-full h-[100vh] flex sm:flex-row flex-col sm:gap-0 gap-5'>
      
      <div className='md:w-[50%] sm:w-[65%] w-[80%]   mt-15 flex flex-col gap-2 one'>
        <div className='w-full flex flex-col gap-4 md:pl-7 md:pr-2 sm:pl-5 sm:pr-2 px-4'>
          <h1 className='text-3xl text-[rgba(225,192,87,1)] font-bold'>PURCHASE</h1>

          <div className='my-4'>

            <table className='border border-1 border-[rgba(225,192,87,1)] border-collapse '>
              <thead className=''>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Product Code</td>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Product Name</td>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Price</td>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Discount</td>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Cart</td>
                <td className='border-r border-[rgba(225,192,87,1)] font-bold lg:text-[12px] text-[9px] p-1'>Quantity</td>
              </thead>
              <tr>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'><img src="barcode.png" className='py-1 px-2 border border-1 border-[rgba(225,192,87,1)] rounded-md w-10' alt="" /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>Mobile</td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>12000</td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>10</td>
                <td className='flex flex-row  justify-center items-center gap-1 border-r border-[rgba(225,192,87,1)] py-2 lg:px-2 px-1'>
                  <p className='rounded-full lg:h-4 h-3 lg:px-2 px-1 mt-1 bg-[rgba(225,192,87,1)] text-white lg:text-[10px] text-[8px] flex justify-center items-center'>Add</p>
                  <img src="subtract icon.png" alt="" className='lg:w-4 w-3 lg:h-4 h-3 mt-1' />
                </td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>2</td>
              </tr>

              <tr>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'><img src="barcode.png" className='py-1 px-2 border border-1 border-[rgba(225,192,87,1)] rounded-md w-10' alt="" /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>Mobile</td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>12000</td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>10</td>
                <td className='flex flex-row  justify-center items-center gap-1 border-r border-[rgba(225,192,87,1)] py-2 lg:px-2 px-1'>
                  <p className='rounded-full lg:h-4 h-3 lg:px-2 px-1 mt-1 bg-[rgba(225,192,87,1)] text-white lg:text-[10px] text-[8px] flex justify-center items-center'>Add</p>
                  <img src="subtract icon.png" alt="" className='lg:w-4 w-3 lg:h-4 h-3 mt-1' />
                </td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)] lg:text-[12px] text-[9px]'>2</td>
              </tr>

              <tr>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'><input type="text" className='p-1 lg:w-16 md:w-9 w-12 lg:text-md md:text-sm sm:text-[9px] text-[7px] outline-none lg:h-6 h-5 rounded-md border border-1 border-[rgba(225,192,87,1)]' /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'><input type="text" className='p-1 lg:w-16 md:w-9 w-12 lg:text-md md:text-sm sm:text-[9px] text-[7px] outline-none lg:h-6 h-5 rounded-md border border-1 border-[rgba(225,192,87,1)]' /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'><input type="text" className='p-1 lg:w-16 md:w-9 w-12 lg:text-md md:text-sm sm:text-[9px] text-[7px] outline-none lg:h-6 h-5 rounded-md border border-1 border-[rgba(225,192,87,1)]' /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'><input type="text" className='p-1 lg:w-16 md:w-9 w-12 lg:text-md md:text-sm sm:text-[9px] text-[7px] outline-none lg:h-6 h-5 rounded-md border border-1 border-[rgba(225,192,87,1)]' /></td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'>---</td>
                <td className='p-1 border-r border-[rgba(225,192,87,1)]'>---</td>
              </tr>
            </table>
          </div>


          <div className='relative '>
            <div className='my-2 flex justify-between'>
              <button className='text-[11px] h-7 px-2 rounded-full bg-[rgba(225,192,87,1)]'>Add New Product</button>
              <div className='flex flex-col gap-2 sm:mr-15 mr-0'>
                <h1 className='text-[14px] font-bold '>Payment Method:</h1>
                <div className='flex gap-2'>
                  <label htmlFor="" className='text-[14px]'>Cash</label>
                  <input type="checkbox" checked={cashCheck} onChange={(e) => setCashCheck(e.target.checked)} className="border border-[rgba(225,192,87,1)]" name="check" />
                  <label htmlFor="" className="text-[14px]">Dues</label>
                  <input type="checkbox" checked={duesCheck} onChange={(e) => setDuesCheck(e.target.checked)} className="border border-[rgba(225,192,87,1)]" name="check" />
                </div>

              </div>

            </div>
            <button className='bg-[rgba(225,192,87,1)] px-1 w-18 rounded-md text-[12px] absolute top-20 right-15 cursor-pointer' onClick={send}>Colculate</button>
          </div>

        </div>

        <div className='w-full'>
          {mode ? (<div className='relative w-full flex mt-3 h-70 '>
            <div className='py-2 px-1 w-50 h-64 bg-[rgba(200,170,70,1)] rounded-tr-xl rounded-br-xl '>
              <div className='w-full h-full flex flex-col gap-2 '>
                <div className='h-[19%] flex gap-1.5'>
                  <input type="text" value={inpVal} placeholder='0' className=' h-full w-[74%] bg-white rounded-md px-1 outline-none ' />
                  <button className='w-[24%] h-full rounded-full bg-white cursor-pointer' onClick={finish}>Del</button>
                </div>
                <div className=' h-[80%] w-[100%] '>
                  <div className='w-full h-full flex flex-col gap-1'>
                    <div className='w-full h-[22%] flex gap-1.5'>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("7")}>7</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("8")}>8</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("9")}>9</button>
                      <button className='w-[22%] h-full rounded-full bg-[rgba(225,192,87,1)] cursor-pointer' onClick={() => shift("/")}>/</button>
                    </div>
                    <div className='w-full h-[22%] flex gap-1.5'>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("4")}>4</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("5")}>5</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("6")}>6</button>
                      <button className='w-[22%] h-full rounded-full bg-[rgba(225,192,87,1)] cursor-pointer' onClick={() => shift("*")}>x</button>
                    </div>
                    <div className='w-full h-[22%] flex gap-1.5'>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("1")}>1</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("2")}>2</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("3")}>3</button>
                      <button className='w-[22%] h-full rounded-full bg-[rgba(225,192,87,1)] cursor-pointer' onClick={() => shift("-")}>-</button>
                    </div>
                    <div className='w-full h-[22%] flex gap-1.5'>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift("0")}>0</button>
                      <button className='w-[22%] h-full rounded-full bg-white cursor-pointer' onClick={() => shift(".")}>.</button>
                      <button className='w-[22%] h-full rounded-full bg-[rgba(225,192,87,1)] cursor-pointer' onClick={total}>=</button>
                      <button className='w-[22%] h-full rounded-full bg-[rgba(225,192,87,1)] cursor-pointer' onClick={() => shift("+")}>+</button>
                    </div>

                  </div>

                </div>
              </div>
            </div>

            <div className='absolute top-25 left-27.5 h-13 w-58 rotate-90 flex justify-center bg-[rgba(225,192,87,1)] rounded-tl-3xl rounded-tr-3xl'>
              <button className=' w-full h-full cursor-pointer' onClick={closeColculator}>
                Close Colculator
              </button>
              <img src="icon/Vector.png" className='absolute bottom-5 w-3 h-13 rotate-90' alt="" />
            </div>
          </div>) :

            (
              <div className='relative h-58 w-13 bg-[rgba(225,192,87,1)] flex items-center mt-7 rounded-tr-3xl rounded-br-3xl justify-center overflow-hidden'>
                <button className='h-full w-full text-black font-semibold cursor-pointer [writing-mode:vertical-rl] [text-orientation:mixed]' onClick={openColculator}>Open Colculator</button>
                <img src="icon/Vector.png" className='absolute top-23 left-10 w-3 h-13 ' alt="" />
              </div>
            )}


        </div>
      </div>

      <div className={work ? 'md:w-[50%] w-[35%]  flex items-center hidden' : 'md:w-[50%] sm:w-[35%] w-[100%]  flex items-center block'} ref={invoice}>
        <div className='lg:w-[40%] md:w-[60%] w-[80%] bg-white shaddow-lg px-2 py-3'>
          <h1 className='text-center text-xl font-bold'>BUNIR AGRI</h1>
          {show1 && (<div className='py-1 flex flex-col gap-2' >
            <div className='flex justify-between'>
              <p className='text-[14px]'>INVOICE-NO</p>
              <p className='text-[14px]'>A209</p>
            </div>
            <div className='w-full'>
              <table className='w-full py-2'>
                <thead className='w-full'>
                  <th className='border border-0 text-center py-1 text-[12px]'>Product Name</th>
                  <th className='border border-0 text-center py-1 text-[12px]'>Price</th>
                  <th className='border border-0 text-center py-1 text-[12px]'>Quantity</th>
                </thead>

                {
                  myInvoice.map((product) => {
                    return (
                      <tbody className='w-full '>
                        <td className='border border-0 py-1.5 text-center text-[12px]'>{product.productName}</td>
                        <td className='border border-0 py-1.5 text-center text-[12px]'>{product.price}</td>
                        <td className='border border-0 py-1.5 text-center text-[12px]'>{product.quantity}</td>
                      </tbody>
                    )
                  })
                }

              </table>
            </div>
            <div className='flex justify-between mt-2'>
              <p className='font-bold text-[12px]'>Total Amount</p>
              <p className='text-[12px]'>3300</p>
            </div>

          </div>)}

          {show2 && (<div className='w-full flex flex-col gap-2' >
            <div className='flex justify-end gap-1'>
              <p className='text-[9px] font-bold'>Date:</p>
              <p className='text-[9px]'>09/30/2024</p>
            </div>

            <div className='relative p-1 rounded-md flex flex-col gap-2 bg-[rgba(235,202,97,1)]'>
              <div className='flex gap-1'>
                <p className='text-[9px] font-bold'>Invoice Number:</p>
                <p className='text-[9px]'>A209</p>
              </div>
              <div className='flex gap-1'>
                <p className='text-[9px] font-bold'>Customer Name</p>
                <p className='text-[9px]'>Yasir Khan</p>
              </div>
              <div className='flex gap-1'>
                <p className='text-[9px] font-bold'>Cnic Number:</p>
                <p className='text-[9px]'><span>(</span>00000-000-0000-0<span>)</span></p>
              </div>
              <div className='flex gap-1'>
                <p className='text-[9px] font-bold w-29'>Customer Address:</p>
                <p className='text-[9px] '>House#30 Canal Road, University Town Peshawer</p>
              </div>
              <div className='flex gap-2'>
                <div className='flex gap-1'>
                  <p className='text-[9px] font-bold'>Total Amount</p>
                  <p className='text-[9px]'>30000 PKR</p>
                </div>
                <div className='flex gap-1'>
                  <p className='text-[9px] font-bold'>After Discount</p>
                  <p className='text-[9px] '>20000 PKR</p>
                </div>
              </div>

              <div className='flex justify-between'>
                <div className='flex gap-1'>
                  <p className='text-[9px] font-bold'>Paid:</p>
                  <p className='text-[9px]'>20000 PKR</p>
                </div>
                <div className='flex gap-1'>
                  <p className='text-[9px] font-bold'>Pending Dues:</p>
                  <p className='text-[9px] '>1000 PKR</p>
                </div>
              </div>

              <div className='absolute top-1 right-1'>
                <img src="cnicupload.png" className='w-9' alt="" />
              </div>
            </div>

            <div className='bg-[rgba(235,202,97,1)] flex justify-center items-center py-1 px-3 rounded-xl w-50 m-auto'>
              <button className='text-[11px]'>Print Invoice</button>
            </div>
          </div>)}
        </div>
      </div>


    </div>
  )
}

export default Sell
