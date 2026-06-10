import React from 'react'

import Image from 'next/image';

import { FaHandSpock } from "react-icons/fa";


const Hero = () => {

    return (

        <div className='md:grid grid-cols-2 bg-[#F8F8FC] lg:px-10'>

            <div className='flex flex-col px-2 md:pl-8 py-20'>

                <p className='flex text-[#6C63FF] pb-2 gap-2 font-semibold lg:text-xl'>Hi, I'M NITHES 
                    <FaHandSpock size={30} className='text-yellow-500'/>

                </p>

                <h1 className='text-3xl font-bold rounded-xl py-2 lg:text-5xl'>Full-Stack Developer</h1>

                <h1 className='text-[#6C63FF] text-3xl font-bold lg:text-5xl pb-2'>& Under Graduate</h1>

                <p className='text-gray-600 pb-5 lg:text-xl'>Building beautiful experiences with <br/>
                     React.js, Next.js & TailWind CSS.</p>

                <div className='flex gap-2'>

                    <button className='border py-2 px-6 rounded-xl bg-black text-white'>View My Work</button>

                    <button className='border py-2 px-6 rounded-xl'>Resume</button>

                </div>


            </div>

            <div className='flex justify-center items-center px-5'>
                <img src="/Nithes.jpeg" className='lg:{h-100 w-80 rounded-full border-6 border-[#6C63FF] }'  />
            </div>


        </div>
    );
}

export default Hero;