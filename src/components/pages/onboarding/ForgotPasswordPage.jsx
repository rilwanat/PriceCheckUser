import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import logginImg from '../../../assets/images/onboarding/login.jpg';
import logginImgTwo from '../../../assets/images/svg/logo.svg';
import LoadingScreen from '../../widgets/LoadingScreen';

import MailOutlineIcon from '@mui/icons-material/MailOutline';


import OnboardingNavigation from '../../widgets/OnboardingNavigation';

export default function ForgotPasswordPage({ 
    isMobile, isMenuOpen, toggleMenu, closeMenu
 }) {

  const [email, setEmail] = useState('email@pricecheck24.com');
  const [password, setPassword] = useState('12345678');

  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const [isSigninLoading, setIsSigninLoading] = useState(false);

  const navigate = useNavigate();

  const [serverResponse, setServerResponse] = useState('');


  
    const [otp1, setOtp1] = useState('');
    const [otp2, setOtp2] = useState('');
    const [otp3, setOtp3] = useState('');
    const [otp4, setOtp4] = useState('');
    const [otp5, setOtp5] = useState('');
    const [otp6, setOtp6] = useState('');
  
    const input1Ref = useRef(null);
    const input2Ref = useRef(null);
    const input3Ref = useRef(null);
    const input4Ref = useRef(null);
    const input5Ref = useRef(null);
    const input6Ref = useRef(null);
  

  
  const handleOTP = async (e) => {
    e.preventDefault();
    navigate('/forgot-password-two');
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
          <div className='w-full rounded-lg'>

            
          <div className='grid grid-cols-1 sm:grid-cols-2 h-full sm:h-screen w-full'>
      
      {/* Mobile */}
          <div className="sm:hidden flex items-center justify-center bg-green-700 h-[200px]">
            <img className="w-56  object-cover" src={logginImgTwo} alt="" />
          </div>

      <div className='bg-red-500 flex flex-col px-8 py-4'>
        {/* <div className='hidden sm:block'><img className="w-56  object-cover" src={logginImgTwo} alt="" /></div> */}
        <form className='bg-white max-w-[480px] w-full  mx-auto  p-8 px-8 rounded-lg  my-8 flex flex-col justify-center' 
        onSubmit={handleOTP}
        >
          <div >
          <h2 className='text-4xl text-darkTheme text-center font-bold'>Forgot Password</h2>
          <p className='text-l text-center text-pcGrayText my-2'>Don’t worry, just enter your email address associated with your account, A password reset Token has been sent to your email. </p>
          <div className='flex flex-col  py-2'>
            {/* <label>Email*</label> */}
            {/* <input className=' bg-white border-2 border-gray-500 mt-2 p-2 focus' style={{ borderRadius: '4px' }}  type='text' value={email} 
            // onChange={(e) => setEmail(e.target.value)} 
            /> */}
            <div className="px-4 py-2">
                            {/* <div className='flex justify-center pb-2' style={{color: '#666666'}}><label>Enter OTP Code sent to {"phoneNumber"}</label></div> */}
                            <div className="flex flex-row justify-center mx-auto">
                                <div className="flex items-center justify-center">
                                    <input
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp1(e.target.value);
                                            if (input2Ref.current) {
                                                input2Ref.current.focus();
                                            }
                                          }}                                          
                                    />
                                </div>
                                <div className="flex items-center justify-center">
                                    <input
                                    ref={input2Ref}
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp2(e.target.value);
                                            if (input3Ref.current) {
                                                input3Ref.current.focus();
                                            }
                                          }}
                                    />
                                </div>
                                <div className="flex items-center justify-center">
                                    <input
                                    ref={input3Ref}
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp3(e.target.value);
                                            if (input4Ref.current) {
                                                input4Ref.current.focus();
                                            }
                                          }}
                                    />
                                </div>
                                <div className="flex items-center justify-center">
                                    <input
                                    ref={input4Ref}
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp4(e.target.value);
                                            if (input5Ref.current) {
                                                input5Ref.current.focus();
                                            }
                                          }}
                                    />
                                </div><div className="flex items-center justify-center">
                                    <input
                                    ref={input5Ref}
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp5(e.target.value);
                                            if (input6Ref.current) {
                                                input6Ref.current.focus();
                                            }
                                          }}
                                    />
                                </div>
                                <div className="flex items-center justify-center">
                                    <input
                                    ref={input6Ref}
                                        className="mx-1 p-2 focus border border-gray-300 text-center" style={{width: '40px', outline: 'none', borderRadius: '8px'}}
                                        inputMode="numeric" pattern="[0-9]" maxLength={1}
                                        onChange={(e) => { 
                                            setOtp6(e.target.value);
                                            // if (input2Ref.current) {
                                            //     input2Ref.current.focus();
                                            // }
                                          }}
                                    />
                                </div>                     
                            </div>
                          </div>
          </div>
          
          
          <button className='w-full my-5 py-2 bg-darkTheme  text-white font-semibold' type='submit' 
          style={{ borderRadius: '8px' }} 
          disabled={isSigninLoading || isSignupLoading}>{ isSigninLoading ? <LoadingScreen /> : 'Get Token'}</button>
          


          <div className='flex justify-center text-pcGrayText py-2'>
            <p className='mr-1'>OTP expires in</p>
            <p>00:00</p>
          </div>

          <div className='flex justify-center text-pcGrayText py-2'>
            <p className='mr-1'>Remember your password?</p>
            <p className='cursor-pointer text-darkTheme font-semibold' onClick={logIn}> Login</p>
          </div>
          
          
          <div className='flex justify-center text-gray-400 py-2 text-center text-sm h-1'>
            <p>{serverResponse}</p>
          </div>
          </div>

        </form>
        <div className='md:flex justify-between  hidden sm:block'>
          <p className="text-sm">Copyright &copy; 2025 PriceCheck24</p>
          <div className='flex'>
            <MailOutlineIcon className=' p-1' style={{  }}/>
            <p className="text-sm">help@priceCheck24.com</p>
          </div>
        </div>
      </div>




      {/* <OnboardingNavigation /> */}
      
    </div>


          </div>
        </div> 


    </div>
  );
}
