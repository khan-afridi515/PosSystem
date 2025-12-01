
import React, { useState, useMemo, useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";



export default function ProductList() {
    // ------------------------------------------------------------------
    // 1) Static data (replace with API later)
    // ------------------------------------------------------------------
    const initialProducts = [
        {
            id: 1,
            name: "Sony HeadPhone",
            category: "Electronics",
            productImg: "/barcode.png",
            price: "1100 PKR",
            qualityImg: "/product/percentage/percentage(0).png",
        },
        {
            id: 2,
            name: "Samsung Mobile",
            category: "Electronics",
            productImg: "/barcode.png",
            price: "35000 PKR",
            qualityImg: "/product/percentage/percentage(1).png",
        },
        {
            id: 3,
            name: "Dell Laptop",
            category: "Computers",
            productImg: "/barcode.png",
            price: "95000 PKR",
            qualityImg: "/product/percentage/percentage(2).png",
        },
        // add more items as needed
    ];

    // ------------------------------------------------------------------
    // 2) React state
    // ------------------------------------------------------------------
    const [products, setProducts] = useState(initialProducts); // product list (dynamic)
    const [query, setQuery] = useState("");                    // controlled input value
    const [debouncedQuery, setDebouncedQuery] = useState("");  // debounced value
    const [update, setUpdate] = useState(false);


    useEffect(() => {
        const id = setTimeout(() => {
            setDebouncedQuery(query.trim().toLowerCase());
        }, 300); // 300ms debounce delay

        return () => clearTimeout(id);
    }, [query]);


    const opc = useRef();
    const fom = useRef();
    const load = useRef();
    const added = useRef();
  
    function visible(){
        // opc.current.style.opacity = "0.2";
        // fom.current.style.display = "block";

        setUpdate(true);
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
          setUpdate(false);
          
        }, 2000)
       }, 2000)
      
       fom.current.style.display = "none";
    }



    return (
        <div
            className="relative w-full min-h-screen bg-cover"
            style={{ backgroundImage: "url('log/log.png')" }}

        >
            <div className={update ? "pt-14 pl-8 pr-8 blur-sm sm:w-[80%] w-[100%]":"pt-14 pl-8 pr-8 sm:w-[80%] w-[100%]"}>
                <h1 className="text-4xl text-[#EBCA61] font-bold">PRODUCTS</h1>

                {/* Search bar */}
                <div className="pt-8 flex items-center gap-3">
                    <div className="w-[90%] shadow-xl flex items-center px-3 py-2 bg-white shadow-sm">
                        <FaSearch className="text-yellow-500 text-lg mr-3" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            type="text"
                            placeholder="Search by name or category..."
                            className="w-full outline-none text-gray-700 placeholder-gray-400"
                        />
                    </div>

                    {/* Show count */}

                </div>

                {/* Table container */}
                <div className="py-1 w-[90%] bg-white mt-6 rounded-xl  overflow-auto">
                    <table className="w-full border-collapse">
                        <thead className="bg-white">
                            <tr>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">S.no</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Product</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Action</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Category</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Image</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Price</th>
                                <th className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-left text-[12px]">Quality</th>
                            </tr>
                        </thead>

                        <tbody>

                            {initialProducts.map((product, index) => (
                                <tr key={product.id} className="hover:bg-gray-50">
                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-1 text-[12px]">{index + 1}</td>

                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-1 text-[12px]">{product.name}</td>

                                    <td className="border-r border-[rgba(235,202,97,1)] h-full px-4 py-1 flex justify-center items-center">
                                        <button

                                            className="bg-[#416141CC] text-white px-4 py-1 rounded-2xl text-[10px] border-0 cursor-pointer"
                                            onClick={visible}
                                        >
                                            Update
                                        </button>

                                        {/* <button
                                                onClick={() => handleDelete(product.id)}
                                                className="bg-red-500 text-white px-4 py-1 ml-1 rounded-2xl text-[10px] border-0"
                                            >
                                                Delete
                                            </button> */}
                                        <button className="w-6"><img src="delete.png" className=" ml-2 w-full" alt="" /></button>
                                    </td>

                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-[12px]">{product.category}</td>

                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-2">
                                        <img src={product.productImg} alt={product.name} className=" w-12" />
                                    </td>

                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-2 text-[12px]">{product.price}</td>

                                    <td className="border-r border-[rgba(235,202,97,1)] px-4 py-0">
                                        <img src={product.qualityImg} alt="quality" className="w-20 h-2" />
                                    </td>
                                </tr>
                            ))
                            }
                        </tbody>
                    </table>

                    {/* Add product button */}
                    <div className="pt-4 flex flex-col gap-8">
                        <button

                            className="bg-[#EBCA61] rounded-xl px-5 py-1 text-white font-semibold text-[12px] w-35"
                        >
                            Add New Product
                        </button>

                        {/* simple pagination placeholders */}
                        <div className='py-1 px-4 border border border-[rgba(225,192,87,1)] sm:w-[28%] w-[70%] m-auto'>
                            <div className='flex justify-between'>
                                <img src="icon/LFT ICON (1).png" className="w-4 h-4" alt="" />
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
            </div>



            <div className='absolute hidden top-65 left-78 w-60 h-30' ref={load}>
                <img src="LOADING.png" className="w-full h-full" alt="" />
            </div>

            <div className='absolute hidden top-65 left-78 w-60 h-30' ref={added}>
                <img src="PRODUCT ADDED.png" className="w-full h-full" alt="" />
            </div>
            <div className={update ? 'absolute top-60 left-50 block shadow-[0_0_15px_rgba(0,0,0,0.3)] bg-white rounded-xl w-65 z-50':'absolute top-60 left-50 hidden shadow-[0_0_15px_rgba(0,0,0,0.3)] bg-white rounded-xl w-65 z-50'} ref={fom}>
                <form className='px-3 py-2' onSubmit={handlePut}>
                    <h1 className='text-center text-sm font-bold'>Update Product</h1>
                    <div className='relative py-2 flex gap-1 flex-col'>
                        <div className='flex justify-between'>
                            <label htmlFor="" className='text-[10px] w-[40%] mt-1'>Product Name</label>
                            <input type="text" className='w-[58%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl' />
                        </div>
                        <div className='flex justify-between'>
                            <label htmlFor="" className='text-[10px] w-[40%] mt-1'>Category</label>
                            {/* <input type="text" /> */}
                            <select className='w-[58%] border border-1 border-[rgba(225,192,87,1)] outline-none text-[9px] px-2 py-[1px] rounded-xl'>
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

        </div>
    );
}


// // the above my own ok






