import React, { useState } from 'react'
import { duesDetails } from './pendingDues'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';






const Dues = () => {

    const [mySystem, setMySystem] = useState(false);
    const [editOption, setEditOption] = useState(false);
    const [saveLog, setSaveLog] = useState()
    
    
    const myDetail = (myNum) =>{
      setMySystem(true);
      setSaveLog(myNum);
    }
    
    const regane = () =>{
        setMySystem(false);
    }
    
    const saveEdit = () =>{
        setEditOption(true);
    }
    
    const backScreen = () =>{
        setEditOption(false);
    }



    return (
        <div className='relative w-full min-h-screen bg-cover'>
            <div className={mySystem || editOption ? "blur-sm pt-14 pl-8 pr-8 w-[60%] my-6":"pt-14 pl-8 pr-8 w-[60%] my-6"}>


                <div className="w-[100%] flex justify-between">
                    <h1 className="text-3xl text-[#EBCA61] font-bold">PENDING DUES</h1>
                    <Link to="/PaymentDet"><img src="employ/back.png" className='w-7 mt-2 mr-3 cursor-pointer' alt="" /></Link>
                </div>

                {/* Search bar */}
                <div className="pt-8 flex items-center gap-3">
                    <div className="w-[100%] shadow-md flex items-center px-3 py-2 bg-white shadow-sm">
                        <FaSearch className="text-yellow-500 text-lg mr-3" />
                        <input

                            type="text"
                            placeholder="Search by name or category..."
                            className="w-full outline-none text-gray-700 placeholder-gray-400"
                        />
                    </div>

                    {/* Show count */}

                </div>

                {/* Table container */}
                <div className="py-1 w-[100%] bg-white mt-6 rounded-xl  overflow-auto">
                    <table className="w-full border-collapse border border-[rgba(235,202,97,1)]">
                        <thead className="bg-white">
                            <tr>
                                <th className="border-r border-l border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Customer Id</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Customer Name</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Cnic Number</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Dues Pending</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Details</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left md:text-[12px] text-[9px]">Actions</th>
                            </tr>
                        </thead>



                        {
                            duesDetails.map((singleRow, index) => {
                                return (
                                    <tbody>
                                        <td className="border-r border-l border-[rgba(235,202,97,1)] px-2 py-1 md:text-[12px] text-[10px] text-center">00{index}</td>

                                        <td className="border-r border-[rgba(235,202,97,1)] px-2 py-1 md:text-[12px] text-[10px] text-center">{singleRow.Cname}</td>

                                        <td className="border-r border-[rgba(235,202,97,1)] px-2 py-1 md:text-[12px] text-[10px] text-center">{singleRow.CNumber}</td>

                                        <td className="border-r border-[rgba(235,202,97,1)] px-2 py-2 md:text-[12px] text-[10px] text-center">{singleRow.duesPending}</td>

                                        <td className='border-r border-[rgba(235,202,97,1)] py-1 px-2 md:text-[12px] text-[10px]'><button className='px-2 py-1 rounded-2xl border border-1 border-[rgba(235,202,97,1)] text-[9px] text-black cursor-pointer' onClick={() => myDetail(singleRow)}>View Details</button></td>

                                        <td className="border-r border-[rgba(235,202,97,1)] px-2 py-1 pb-3 md:text-[12px] text-[10px] text-center flex gap-3 ">
                                            <img src="delete.png" className="md:w-5 w-4" alt="" />
                                            <i className="fa-solid fa-pencil mt-1 md:text-[13px] text-[11px] cursor-pointer" onClick={saveEdit}></i>
                                        </td>
                                    </tbody>

                                )
                            })
                        }

                        <tr>
                            <td className='text-center py-1'><input type="text" className='rounded-md p-1 border m-auto border-1 w-15 h-5 text-[10px] outline-none '></input></td>
                            <td className='text-center py-1'><input type="text" className='rounded-md p-1 border m-auto border-1 w-15 h-5 text-[10px] outline-none '></input></td>
                            <td className='text-center py-1'><input type="text" className='rounded-md p-1 border m-auto border-1 w-15 h-5 text-[10px] outline-none '></input></td>
                            <td className='text-center py-1'><input type="text" className='rounded-md p-1 border m-auto border-1 w-15 h-5 text-[10px] outline-none '></input></td>
                            <td className='text-center py-1 text-[20px]'>....</td>
                            <td className='text-center py-1 text-[20px]'>....</td>
                        </tr>



                    </table>

                    {/* Add product button */}
                    <div className="pt-4 flex flex-col gap-8">
                        <button

                            className="bg-[#EBCA61] rounded-xl px-5 py-1 text-white font-semibold text-[12px] w-35"
                        >
                            Add New Product
                        </button>

                        {/* simple pagination placeholders */}
                        <div className='py-1 px-4 border border border-[rgba(225,192,87,1)] sm:w-[50%] w-[70%] m-auto'>
                            <div className='flex justify-between'>
                                <img src="icon/LFT ICON (1).png" className="w-4 h-4" alt="" />
                                <div className='flex gap-2'>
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

            </div>

            <div className={mySystem ? "block absolute bg-white top-50 left-70 rounded-tr-xl rounded-tl-xl w-75 border-1 border-[rgba(225,192,87,1)]":"hidden absolute bg-white top-50 left-70 rounded-tr-xl rounded-tl-xl w-75 border-1 border-[rgba(225,192,87,1)]"}>
                <div className="bg-[rgba(225,192,87,1)] rounded-tr-md rounded-tl-md py-3 px-2 relative">
                    <p className="text-[13px] text-white text-center">Aziz - Dues Details</p>
                    <img src="payment/back.png" onClick={regane} className="w-6 absolute top-2 mt-[2px] right-2 cursor-pointer" alt="" />
                </div>
                <div className="w-full">
                    <table className="w-full px-1 border border-[rgba(225,192,87,1)]">
                        <thead className="w-full">
                            <th className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">Invoice No</th>
                            <th className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">Date</th>
                            <th className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">Product Bought</th>
                            <th className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">Price</th>
                        </thead>
                        <tbody className="w-full">
                            <td className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">A102</td>
                            <td className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">02/01/2002</td>
                            <td className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">Watch</td>
                            <td className="border border-0 text-[11px] text-center py-1 border-r border-[rgba(225,192,87,1)]">1000 PKR</td>
                        </tbody>
                    </table>
                </div>
                <div className="w-full flex flex-col justify-center items-end px-3 gap-1 mt-6">
                    <button className=" text-white bg-[rgba(225,192,87,1)] text-[10px] rounded-lg w-16 h-5">Total Dues</button>
                    <p className="text-[13px] mr-1">1250 PKR</p>
                </div>
            </div>

            <div className={editOption ? "block absolute bg-white top-50 left-70 rounded-md w-65 border-1 border-[rgba(225,192,87,1)]" : "hidden absolute bg-white top-50 left-70 rounded-tr-xl rounded-tl-xl w-65 border-1 border-[rgba(225,192,87,1)]"}>
                <div className=" rounded-tr-md rounded-tl-md py-3 px-2 relative">
                    <p className="text-[13px] text-black text-center">Bunir Agree</p>
                    <img src="icon/back2.png" onClick={backScreen} className="w-6 absolute top-2 mt-[2px] right-2 cursor-pointer" alt="" />
                </div>
                <div className="w-full flex gap-1 justify-center border border-[rgba(225,192,87,1)] py-[2px]">
                    <div className="w-[32%] flex flex-col gap-1 justify-center border-r border-[rgba(225,192,87,1)]">
                        <p className="p-1 text-[10px] font-bold">Pending Dues</p>
                        <p className="p-1 text-[10px]">15000 PKR</p>
                    </div>
                    <div className="w-[32%] flex flex-col gap-1 jutify-center border-r border-[rgba(225,192,87,1)] py-[2px]">
                        <p className="p-1 text-[10px] font-bold">Amount Paying</p>
                        <input type="text" className="p-1 outline-none border border-1 text-[10px] rounded-md" />
                    </div>
                    <div className="w-[32%] flex flex-col gap-1 justify-center border-r border-[rgba(225,192,87,1)] py-[2px]">
                        <p className="p-1 text-[10px] font-bold">Remining Dues</p>
                        <p className="p-1 text-[10px] ">15000</p>
                    </div>
                </div>
                <div className="w-full flex justify-end px-3 gap-1 mt-6">
                    <p className="text-[10px] font-bold">Date</p>
                    <p className="text-[10px]">10/02/2002</p>
                </div>
                <div className="flex flex-col gap-1 ml-4 mb-2">
                    <p className="text-[10px]"><span className="font-bold">Invoice Number</span>:A201</p>
                    <p className="text-[10px]"><span className="font-bold">Customer Name</span>:Yasir Khan</p>
                    <p className="text-[10px]"><span className="font-bold">CNIC Number</span>:212000000002</p>
                </div>
                <div className="flex justify-center items-center my-1">
                    <button className="bg-[rgba(225,192,87,1)] px-2 py-1 text-[10px] text-white rounded-full">Update Dues</button>
                </div>
            </div>
        </div>
    )
}

export default Dues
