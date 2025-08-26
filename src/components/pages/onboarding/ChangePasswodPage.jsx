import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import logginImg from '../../../assets/images/onboarding/login.jpg';
import logginImgTwo from '../../../assets/images/svg/logo.svg';
import LoadingScreen from '../../widgets/LoadingScreen';

import semicircle from '../../../assets/images/semicircle.png';
import semicircleright from '../../../assets/images/semicircle-right.png';
import thumbs from '../../../assets/images/thumbs.png';


import MailOutlineIcon from '@mui/icons-material/MailOutline';


import OnboardingNavigation from '../../widgets/OnboardingNavigation';

export default function ChangePasswodPage({ 
    isMobile, isMenuOpen, toggleMenu, closeMenu
 }) {

  const [newPassword, setNewPassword] = useState('12345678');
  const [confirmPassword, setConfirmPassword] = useState('12345678');

  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const [isSigninLoading, setIsSigninLoading] = useState(false);

  const navigate = useNavigate();

  const [serverResponse, setServerResponse] = useState('');


  
  const handleOTP = async (e) => {
    e.preventDefault();
    navigate('/user-dashboard');
    return;


    // setIsSignupLoading(true);
    // setServerResponse('');

    // const response = await fetch('http://127.0.0.1:8080/signup', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ email, password }),
    // });

    // if (response.ok) {
    //   const data = await response.json();

    //   // Handle successful sign-in, e.g., store token in local storage
    //   //console.log(data);

    //   //localStorage.setItem('uid', data.uid);
    //   //console.log("Signed up as: " + data.message);

    //   // Redirect to home page
    //   navigate('/home');
    // } else {
    //   const errorData = await response.json();

    //   // Handle sign-in error, e.g., display error message
    //   console.log(errorData.error);
    //   setServerResponse(errorData.error);
    // }

    // setIsSignupLoading(false);
  };

    const logIn = async (e) => {
    e.preventDefault();
    navigate('/login');
    return;
  }

  return (
    <div className='text-sm'>
      {/* <div className="absolute inset-0 ">
        <img
          src={stars}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div> */}

        <div className='flex'>


          <img
            src={semicircle}
            alt="green semicircle"
            className="absolute bottom-0 -left-50 w-[680px] md:w-[680px] h-auto  -z-10 opacity-60"
          />
          
         <img
            src={semicircleright}
            alt="green semicircle"
            className="absolute top-0 right-0 w-[400px] md:w-[400px] h-auto  -z-10 opacity-60"
          />



          <div className='w-full rounded-lg'>

            
          <div className='grid grid-cols-1 sm:grid-cols-2 h-full sm:h-screen w-full'>
      
 

      <div className='flex flex-col justify-center px-8 py-4'>
        <form className='bg-white max-w-[480px] w-full  mx-auto  p-8 px-8 rounded-lg  my-8 flex flex-col  justify-center shadow-lg' 
        onSubmit={handleOTP}
        >
          <div >
          <h2 className='text-4xl text-darkTheme text-center font-bold'>Change Password</h2>
          <p className='text-l text-center text-pcGrayText my-2'>Create a strong password to keep your account secure.</p>
          <div className='flex flex-col  py-2'>
            <label className='font-semibold text-darkTheme'>New Password</label>
            <input className=' bg-white border-2 border-gray-500 mt-2 p-2 focus' style={{ borderRadius: '8px' }}  
            type='password' value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
            />
          </div>
          <div className='flex flex-col  py-2'>
            <label className='font-semibold text-darkTheme'>Confirm Password</label>
            <input className=' bg-white border-2 border-gray-500 mt-2 p-2 focus' style={{ borderRadius: '8px' }}  
            type='password' value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            />
          </div>
          
          
          <button className='w-full my-5 py-2 bg-darkTheme  text-white font-semibold cursor-pointer' type='submit' 
          style={{ borderRadius: '8px' }} 
          disabled={isSigninLoading || isSignupLoading}>{ isSigninLoading ? <LoadingScreen /> : 'Update Password'}</button>
          


          <div className='flex justify-center text-pcGrayText py-2'>
            <p className='mr-1'>Remember your password?</p>
            <p className='cursor-pointer text-darkTheme font-semibold' onClick={logIn}> Login</p>
          </div>
          
          
          <div className='flex justify-center text-gray-400 py-2 text-center text-sm h-1'>
            <p>{serverResponse}</p>
          </div>
          </div>

        </form>
        
      </div>



      <div className="hidden md:flex flex-col ">
        <div className="relative  w-full h-full max-w-md mx-auto rounded-2xl my-8 overflow-hidden shadow-lg">

          

          <div className="absolute inset-0 bg-black opacity-30 rounded-2xl"></div>

          <img src={thumbs} className="absolute bottom-0 w-full object-contain opacity-80" />
        </div>
      </div>


      
    </div>


          </div>
        </div> 


    </div>
  );
}
