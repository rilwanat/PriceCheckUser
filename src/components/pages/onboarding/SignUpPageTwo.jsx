import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import logginImg from '../../../assets/images/onboarding/login.jpg';
import logginImgTwo from '../../../assets/images/svg/logo.svg';
import LoadingScreen from '../../widgets/LoadingScreen';

import MailOutlineIcon from '@mui/icons-material/MailOutline';

import OnboardingNavigation from '../../widgets/OnboardingNavigation';

export default function SignUpPageTwo({ 
    isMobile, isMenuOpen, toggleMenu, closeMenu
 }) {

  // const [email, setEmail] = useState('email@pricecheck24.com');
  const [name, setName] = useState('email@pricecheck24.com');
  const [password, setPassword] = useState('12345678');

  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const [isSigninLoading, setIsSigninLoading] = useState(false);

  const navigate = useNavigate();

  const [serverResponse, setServerResponse] = useState('');


  const handleSignup = async (e) => {
    e.preventDefault();
    navigate('/login');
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
        <div className='hidden sm:block'><img className="w-56  object-cover" src={logginImgTwo} alt="" /></div>
        <form className='bg-red-900 max-w-[400px] w-full  mx-auto  p-8 px-8 rounded-lg  my-8 flex flex-col h-full justify-center' 
        onSubmit={handleSignup}
        >
          <div >
          <h2 className='text-4xl  font-bold'>Sign up</h2>
          <p className='text-l text-pcGrayText my-2'>Start your 30-day free trial</p>
          <div className='flex flex-col  py-2'>
            <label>Name</label>
            <input className=' bg-white border-2 border-gray-500 mt-2 p-2 focus' style={{ borderRadius: '4px' }}  
            type='text' value={name} 
            onChange={(e) => setName(e.target.value)} 
            />
          </div>
          <div className='flex flex-col  py-2'>
            <label>Password</label>
            <input className=' bg-white border-2 border-gray-500 mt-2 p-2 focus' style={{ borderRadius: '4px' }}  
            type='password' value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          {/* <div className='flex justify-between text-gray-400 py-2'>
            <p className='flex items-center'><input className='mr-2' type="checkbox"/> Remember Me</p>
            <p>Forgot Password</p>
          </div> */}
          <button className='w-full my-5 py-2 bg-pcTheme  text-white font-semibold' type='submit' 
          style={{ borderRadius: '4px' }} 
          disabled={isSigninLoading || isSignupLoading}>{ isSigninLoading ? <LoadingScreen /> : 'Create Account'}</button>
          
          <p className='text-l text-pcGrayText my-2 text-center'>OR continue with</p>

          <button className='w-full  py-2 bg-white border-2 border-gray-500 my-1' type='button' 
          style={{ borderRadius: '4px' }} 
          disabled={isSignupLoading || isSigninLoading} 
          // onClick={handleSignup}
          >
            { isSignupLoading ? <LoadingScreen /> : 'Sign up with Google'}
          </button>
          <button className='w-full  py-2 bg-white border-2 border-gray-500 my-1' type='button' 
          style={{ borderRadius: '4px' }} 
          disabled={isSignupLoading || isSigninLoading} 
          // onClick={handleSignup}
          >
            { isSignupLoading ? <LoadingScreen /> : 'Sign up with Facebook'}
          </button>
          <button className='w-full  py-2 bg-white border-2 border-gray-500 my-1' type='button' 
          style={{ borderRadius: '4px' }} 
          disabled={isSignupLoading || isSigninLoading} 
          // onClick={handleSignup}
          >
            { isSignupLoading ? <LoadingScreen /> : 'Sign up with Twitter'}
          </button>


          <div className='flex justify-center text-pcGrayText py-2'>
            <p className='mr-1'>Already have an account?</p>
            <p>Log in</p>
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




      <OnboardingNavigation />
      
    </div>


          </div>
        </div> 


    </div>
  );
}
