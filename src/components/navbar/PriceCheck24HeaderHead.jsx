import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import PriceCheck24HeaderHead from './PriceCheck24HeaderHead';
import AdminSideNavbar from './UserSideNavbar';
import AdminMobileNavbar from './UserMobileNavbar';

// import logo from '../../../assets/images/Featured icon.png';

import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MessageIcon from '@mui/icons-material/Message';
import PersonIcon from '@mui/icons-material/Person';
import SearchIcon from '@mui/icons-material/Search';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';


import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { Visibility, VisibilityOff } from '@mui/icons-material';


// import { getCookie, deleteCookie } from '../../../authUtils'; // Import getCookie function
import CloseIcon from '@mui/icons-material/Close';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
//
const SlideInAccount = styled(motion.div)`
  position: fixed;
  top: 0rem;
  right: 0;
  width: calc(100% - 2rem);
  height: 70vh;
  /*background-color: rgba(0, 0, 0, 0.5);  Semi-transparent background */
  z-index: 1000; /* Ensure the menu is on top of other content */
  overflow-x: hidden;

  @media (min-width: 960px) {
    width: 40%;
  }
`;
const AccountContent = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: #F0F3FF;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;
const AccountContentInner = styled.div`
  height: 100%; /* Ensure the inner content fills the container */
  max-height: 100%; /* Limit the height to the container's height */
  overflow-y: auto; /* Enable vertical scrolling if content overflows */
`;
const accountItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.5 } },
};
//


export default function PriceCheck24Header({ isLive, parsedAdminData }) {
  const navigate = useNavigate();
  // const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);

  useEffect(() => {
    // alert("2. " + parsedAdminData.fullname);
    // alert(parsedAdminData, null, 2);
    // alert(parsedAdminData.data.fullname);
    // console.log(adminData);
  }, [
    // adminData
  ]);

  
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const toggleAccount = () => {
    setIsAccountOpen(!isAccountOpen);
  };

  const logout = () => {
    deleteCookie('pricecheck24-user-admin-token'); 
    deleteCookie('pricecheck24-user-admin-details'); 
    // navigate(isLive ? process.env.REACT_APP_API_SERVER_LIVE_URL + '/login' : '/login');
    navigate('/');
  }


  return (
    <>
      <div className='px-10 py-4 flex flex-col md:flex-row justify-between items-center bg-darkTheme'>
        <div className="flex items-center">
          {/* <img
            className="block h-10 w-auto max-w-none"
            // src={logo}
            alt="Logo"
            onClick={() => {  }}
            style={{ cursor: 'pointer' }}
          /> */}
        </div>

        <div className='flex items-center'>
          {
            
            <div className='flex items-center' style={{ height: "40px" }}>
              <div className='hidden flex-col mr-4 md:flex items-end'>
                {/* <p className='text-sm '>{adminDetails && adminDetails.Email}</p> */}
                {/* { parsedAdminData && <p className='text-sm font-bold text-white'>{ parsedAdminData.fullname }</p> } */}
                {/* { <p className='text-sm font-bold text-white'>{'rbapps'}</p> } */}
                <p className='text-sm text-white'>{'user'}</p>
              </div>

              <div className='bg-lighterGreen flex items-center justify-center' style={{ height: "40px", width: "40px", borderRadius: '20px' }}
                onClick={() => { toggleAccount(); }}
              >
                <PersonIcon className="text-white cursor-pointer" />
              </div>

              
              {/* <div className='' style={{height: "20px" }} >
                <ArrowDropDownIcon style={{fontSize: '20px' }} className=" mb-2 text-white cursor-pointer" />
              </div> */}
             
            </div>
          }
        </div>
      </div>




      <SlideInAccount 
        initial={{ x: '100%' }}
        animate={{ x: isAccountOpen ? 0 : '100%' }}
        transition={{ duration: 0.2 }} 
        // exit={{ x: '100%', transition: { type: 'spring', damping: 15, stiffness: 20 } }} // Define exit animation with spring
      // variants={bagItemVariants}
      >
      <AccountContent>
        <AccountContentInner>
          <div className='fixed top-0 bg-darkTheme h-8 w-full z-50'></div>

          <div className='mx-2  h-full'>      
            <motion.span
              variants={accountItemVariants}
              initial="hidden"
              animate={isAccountOpen ? "visible" : "hidden"}
              className="text-gray-900 text-sm  block "
              onClick={() => {  }}
            >
              
            <div 
              // className={"mini-cart-content " + (options.miniCart ? 'mini-cart-content-toggle' : '')} 
              style={{ maxHeight: '100%', overflowY: 'hidden' }}
              //  style={{ maxHeight: '600px', overflowY: 'hidden' }}
              // style={{ maxHeight: '600px', overflowY: 'hidden', position: 'relative' }}
            >
                        
              <div className='grid grid-cols-12 gap-4 my-8 ' style={{ height: '60vh' }}>
                            
                  


                            {/* <div className='col-span-8 px-2' style={{ boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)' }}> */}
{
<div className='col-span-12 px-2 h-full ' style={{ display: 'flex', flexDirection: 'column' }}>
                            {/* <div className='col-span-8 shadow-xl'> */}

                            <div className='flex justify-between items-center ml-4'>
            <motion.span
              variants={accountItemVariants}
              initial="hidden"
              animate={isAccountOpen ? "visible" : "hidden"}
              className="text-gray-900 text-sm font-bold  block my-4"
              // onClick={() => {navigateToOnSale();}}
            >
              My Account
            </motion.span>
              <CloseIcon onClick={toggleAccount} style={{ }} className="block p-1 my-4 mr-5 cursor-pointer"/>
              {/* <ArrowRightAltIcon 
              onClick={toggleAccount} 
              className="block h-8 w-auto my-4 mr-5"
              
              style={{ cursor: 'pointer', width: isHoverCreateAccount ? '32px' : '44px', transition: 'width 0.3s ease' }} 
            // onMouseEnter={handleHoverCreateAccount}
            // onMouseLeave={handleLeaveCreateAccount}
              /> */}
            </div>

            <hr style={{ borderColor: '#888888' }} className='ml-4 '/>



                            <div className="m-2 mb-10 "
                        style={{ maxHeight: '50vh', overflowY: 'auto' }}
                        >
                            <div className=" mb-8">
                                <div className=" "/>
                                <div className=" mx-4 mt-4" id="">
                                    <div className="u-column1 col-1 justify-center">
                                        {/* <h2>Login</h2> */}
                                        {/* <form className="woocommerce-form woocommerce-form-login login" method="post"> */}
                                        <div className="">
        {/* <label htmlFor="reg_firstname">First name&nbsp;<span className="required">*</span></label> */}
        {/* <input 
        value={registrationFirstname}
        placeholder="Enter your Firstname"
        onChange={(e) => setRegistrationFirstname(e.target.value)}
        type="text" className="woocommerce-Input woocommerce-Input--text input-text" name="firstname" id="reg_firstname" autoComplete="given-name" /> */}
    </div>

    {/* <div className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide mt-4">
        <label htmlFor="reg_lastname">Last name&nbsp;<span className="required">*</span></label>
        <input 
        value={registrationLastname}
        placeholder="Enter your Lastname"
        onChange={(e) => setRegistrationLastname(e.target.value)}
        type="text" className="woocommerce-Input woocommerce-Input--text input-text" name="lastname" id="reg_lastname" autoComplete="family-name" />
    </div> */}


    {/* <div className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide mt-4">
        <label htmlFor="reg_email">Email address&nbsp;<span className="required">*</span></label>
        <input 
        value={registrationEmailAddress}
        placeholder="Enter your email"
        onChange={(e) => setRegistrationEmailAddress(e.target.value)}
        type="email" className="woocommerce-Input woocommerce-Input--text input-text" name="email" id="reg_email" autoComplete="email" />
    </div> */}

                                            {/* <div className='my-2 text-sm' style={{ color: '#c2572b' }}>{errorMessage.message}</div> */}

                                            

                                            {/* <p className='ml-2 mb-2 text-xs'>A link to set a new password will be sent to your email address.</p> */}
                                            {/* <p className='ml-2 mb-2 text-xs'>Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="">privacy policy</a>.</p> */}
                                            
                                            <div className='flex justify-between items-center flex-col md:flex-row text-black'>
                                              <div className='flex flex-col justify-center '>
                                              <div className="md:mr-4 cursor-pointer" onClick={ () => logout() }>
                                                {/* <input className="" name="" type="checkbox" id="" defaultValue="forever"/> */}
                                                <span className='ml-2 text-red-600'>Logout</span>
                                              </div>
                                              
                                              
                                              </div>
                                              <motion.div
                    className="text-black text-xs font-bold cursor-pointer md:mr-4  z-50"
                    // onClick={(e) => {if (!isLoading) registerUser(e)}}
                    // onMouseEnter={() => setHoveredMenuItem('REGISTER')}
                    // onMouseLeave={() => setHoveredMenuItem('REGISTERX')}
                  >
                  <div style={{ position: 'relative' }} className='text-lg my-2'
                  // ' border-black border-2 px-4 py-1 my-2'
                  >
{/* <span id="register-text">{isLoading ? 'Please wait..' : 'Register'}</span> */}
      <div 
      // className={`absolute bg-black 
      // ${hoveredMenuItem === 'REGISTER' ? 'transition-all duration-300' : hoveredMenuItem === "REGISTERX" ? 'transition-all duration-300' : ''}` } 
      style={{ 
      //   width: menuWidthRegister, height: '2px', 
      // left: hoveredMenuItem === 'REGISTER' ? 0 : 'auto',
      // right: hoveredMenuItem === 'REGISTER' ? 0 : menuWidthRegister
       }} />
</div>
</motion.div>
                                              
                                            </div>

                                            

                                            
                                            
                                            <div className='mt-4'>
                                            <div className="mt-2 font-bold text-lg md:text-left text-center">

                                              {/* <a onClick={() => toggleAccountForSignIn()}>Sign In</a> */}
                                              </div>
                                            </div>


                                        
                                    </div>                                    
                                </div>
                            </div>


                        </div>


                            </div> 


                            }
                        </div>


                    </div>

                    
                    
            </motion.span>

            
            
          </div>

          

          
        </ AccountContentInner>
    
    </AccountContent>
  </SlideInAccount>
    </>
  );
}
