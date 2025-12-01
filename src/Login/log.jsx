import React, { useEffect } from 'react'
import { Mail, Lock } from "lucide-react"; 
import { useNavigate } from 'react-router-dom';

const Login = () => {
     
    const navigate = useNavigate();
    const change = () =>{
        navigate('/welcome');
     }

    
  return (
    <div className='w-full lg:h-[100vh] h-150 '>
      <div
            className="w-full h-full flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: "url('log/log.png')" }}
        >
            {/* Outer Golden Border */}
            <div className="border-8 border-[#EBCA61] lg:w-[75%] w-[82%] h-[90%] flex justify-center items-center p-2">
            <img
            src="categ/Line 33.png"
            className="absolute top-4 lg:left-51 md:left-32 sm:left-26 xs:left-18 left-13 md:h-40 h-30"
            alt=""
          />

                {/* Inner White Box */}
                <div className="border-20 border-[#EBCA61] pb-10 lg:w-[40%] md:w-[50%] sm:w-[70%] w-[90%] bg-white h-[90%]  shadow-xl flex flex-col items-center justify-center relative">

                    {/* Top Illustration */}
                    <img
                        src="cartoon.svg"
                        alt="login illustration"
                        className="lg:w-32 md:w-29 sm:w-25 w-24 absolute -top-14"
                    />

                    {/* Login Form */}
                    <form className="mt-24 w-3/4 flex flex-col items-center justify-center m-auto space-y-4">

                        {/* Email Input */}
                        <div className="relative w-full flex justify-center items-center">
                            <Mail className="absolute sm:left-6 left-4 sm:top-3 text-gray-500" size={16} />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="sm:w-[90%] w-[100%]  lg:text-[15px] sm:text-[14px] text-[11px] pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#EBCA61]"
                                // className="w-[90%] border border-1 border-black pl-10 pr-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#EBCA61]"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative w-full flex items-center justify-center">
                            <Lock className="absolute sm:left-6 left-4 top-3 text-gray-500" size={16} />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="sm:w-[90%] w-[100%] lg:text-[15px] sm:text-[14px] text-[11px] pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#EBCA61]"
                            />
                            <span className="absolute right-5 top-2 text-gray-500 cursor-pointer">
                                👁️
                            </span>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="w-full flex justify-center items-center text-sm text-gray-600">
                            <div className='sm:w-[90%] w-[100%] flex justify-between text-sm text-gray- 600'>
                                 
                            <label className="flex items-center space-x-2 lg:text-[15px] sm:text-[13px] text-[10px]">
                                <input type="checkbox" className="accent-[#EBCA61]" />
                                <span>Remember Me</span>
                            </label>
                            <a href="#" className="hover:text-[#EBCA61] lg:text-[15px] sm:text-[13px] text-[10px]">
                                Forgot Password
                            </a>

                            </div>
                        </div>

                        {/* Login Button */}
                        <div className='w-full flex justify-center items-center'>
                        <button
                            type="submit"
                            className="sm:w-[90%] w-[100%] py-2 bg-[#EBCA61] text-white font-semibold rounded-md cursor-pointer"
                            onClick={change}
                        >
                            Login
                        </button>
                        </div>
                        

                        {/* Register Link */}
                        <p className="text-center lg:text-[15px] sm:text-[13px] text-[11px] mt-2">
                            Not registered yet?{" "}
                            <a href="#" className="text-[#EBCA61] font-medium hover:underline">
                                Create an account
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}



export default Login
