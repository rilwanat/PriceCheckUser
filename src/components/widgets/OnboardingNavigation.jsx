import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';


import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function OnboardingNavigation({ 
    isMobile, isMenuOpen, toggleMenu, closeMenu
 }) {

  return (
    <>
    <div className='hidden sm:block'>
        <img className='w-full h-full object-cover bg-black' 
        // src={logginImg} 
        alt="" />
        <div className='absolute top-0 left-1/2 w-1/2 h-full flex justify-center  '>
        <div className='flex flex-col justify-end mb-16 w-4/5'>
          <p className='text-white text-3xl '>“We’ve been using Untitled to kick start every new project and can’t imagine working without it.”</p>
          <p className='text-white text-2xl mt-8'>Name</p>
          <div className='flex justify-between my-8'>
            <div className='flex flex-col'>
              <p className='text-white text-l '>Name</p>
              <p className='text-white text-l '>Name</p>
            </div>
            <div className='flex text-white text-2xl '>
              <div className='flex border-2 items-center justify-center mr-8' style={{ borderRadius: '20px', width: '40px', height: '40px' } }>
                <ArrowBackIcon className=' ' style={{  }}/>
              </div>
              <div className='flex border-2 items-center justify-center ' style={{ borderRadius: '20px', width: '40px', height: '40px' } }>
                <ArrowForwardIcon className=' ' style={{  }}/>
              </div>
            </div>
          </div>
        </div>
          </div>
      </div>

    </>
  );
}
