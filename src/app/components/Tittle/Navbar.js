'use client';

import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='bg-[#1A1A2E] text-white'>
            <div className='flex justify-between items-center p-5 lg:px-10'>

                <div className='text-4xl flex'>
                    <h1>Nithes</h1>
                    <h1 className='text-[#6C63FF]'>.K</h1>
                </div>

                <div className='hidden md:flex gap-10 items-center'>
                    <a href='#'>Home</a>
                    <a href='#'>About</a>
                    <a href='#'>Projects</a>
                    <a href='#'>Skills</a>
                    <a href='#'className='border py-2 px-4 rounded-xl bg-[#6C63FF]'>
                        Contact
                    </a>
                </div>

                {/* Hamburger Button */}
                <button className='md:hidden flex flex-col gap-1' onClick={() => setIsOpen(!isOpen)} >
                    <span className='w-7 h-1 bg-white rounded'></span>
                    <span className='w-7 h-1 bg-white rounded'></span>
                    <span className='w-7 h-1 bg-white rounded'></span>
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className='md:hidden flex flex-col gap-5 p-5 text-center bg-[#1A1A2E]'>
                    <a href='#'>Home</a>
                    <a href='#'>About</a>
                    <a href='#'>Projects</a>
                    <a href='#'>Skills</a>
                    <a href='#' className='border py-2 px-4 rounded-xl bg-[#6C63FF] w-fit flex justify-center items-center' > Contact </a>
                </div>
            )}
        </div>
    );
};

export default Navbar;