import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

import styles from './UserMobileNavbar.module.css';
import { NavLink } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';
import { navData } from './UserNavData';
import logo from '../../assets/images/svg/logo.svg';

import PersonIcon from '@mui/icons-material/Person';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

// import { getCookie, deleteCookie } from '../../../authUtils'; // Import getCookie function
import CloseIcon from '@mui/icons-material/Close';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Logout } from '@mui/icons-material';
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


export default function AdminMobileNavbar({ isLive, parsedAdminData }) {
  const navigate = useNavigate();
  const [isMenuOpen, setMenuOpen] = useState(false);

  const MenuNavData = navData.filter(item => item.id >= 1 && item.id <= 9);
  const filteredNavData = navData.filter(item => item.id === 10 || item.id === 11);

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };
  const closeMenu = () => {
    setMenuOpen(false);
  };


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
    <div className="bg-darkTheme px-4" style={{ height: '80px' }}>
      <div className="flex justify-between">
        {/* <div className="mobile-menu-button " onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div> */}
        <div className="flex items-center">
          <img
            className="block h-10 w-auto max-w-none"
            src={logo}
            alt="Logo"
            onClick={toggleMenu}
            // onClick={() => {navigate(isLive ? process.env.REACT_APP_API_SERVER_LIVE_URL : '/');}}
            style={{ cursor: 'pointer' }}
          />
        </div>

        <div className="flex items-center mr-4" style={{ height: '80px' }}>
          <div className="mr-4 md:flex justify-end" style={{}}>
            <div className="text-right">
              {/* <p className='text-sm '>{storedAdminDetails && storedAdminDetails.Email}</p> */}
              {/* { parsedAdminData && <p className='text-sm font-bold text-white'>{ parsedAdminData.fullname }</p> } */}
              {/* <p className="text-sm font-bold text-white">{'rbapps'}</p> */}
              <p className="text-sm text-white">{'user'}</p>
            </div>
          </div>

          <div
            className="bg-lighterGreen flex items-center justify-center"
            style={{ height: '40px', width: '40px', borderRadius: '20px' }}
            onClick={() => { toggleAccount(); }}
          >
            <PersonIcon className="text-white cursor-pointer" />
          </div>

          {/* <div className='' style={{height: "20px" }} >
            <ArrowDropDownIcon style={{fontSize: '20px' }} className=" mb-2 text-white cursor-pointer" />
          </div> */}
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
                                            
                                            <div className='flex justify-between items-center flex-row text-black'>
                                              <div className='flex flex-col justify-center '>
                                              <div className="md:mr-4 cursor-pointer" onClick={ () => logout() }>
                                                {/* <input className="" name="" type="checkbox" id="" defaultValue="forever"/> */}
                                                <span className='ml-2 text-pcTextGray'>Logout</span>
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

  

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="navbar-menu relative z-50">
          <div className="navbar-backdrop fixed inset-0" onClick={closeMenu}></div>

          <nav
            className="fixed top-0 left-0 bottom-0 flex flex-col w-5/6 max-w-sm py-6 pr-4 border-r overflow-y-auto bg-white"
            style={{}}
          >
            <div className="flex items-center">
              <a className="mr-auto text-3xl font-bold leading-none" href="#">
                <img className="ml-8 w-40 h-16 object-scale-down" src={logo} alt="" />
              </a>

              <button className="navbar-close cursor-pointer" onClick={closeMenu}>
                <FontAwesomeIcon
                  icon={faTimes}
                  //color="white"
                  className="ml-4 mr-4 text-darkTheme"
                  style={{
                    // backgroundColor: '#E5F1FD',
                    // color: '#0E6F8F',
                    // color: '#ffffff',
                    width: '16px',
                    height: '16px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '25%',
                    padding: '16px',
                  }}
                />
              </button>
            </div>

            <div className="mt-0">
              {/* <ul> */}
              {MenuNavData.map((item) => (
                <div className={styles.navLinks}>
                  <NavLink
                    key={item.id}
                    className={styles.sideitem}
                    to={isLive ? process.env.REACT_APP_API_SERVER_LIVE_URL + `/${item.link}` : `/${item.link}`}
                  >
                    {item.icon}
                    <span className={styles.linkText}>{item.text}</span>
                  </NavLink>
                </div>
              ))}
              {/* </ul> */}
            </div>

            <div className='absolute bottom-0'>
              <div>
                {filteredNavData.map((item) => (
                  <NavLink 
                  key={item.id}
                  className={styles.sideitem}
                  to={isLive ? process.env.REACT_APP_API_SERVER_LIVE_URL + `/${item.link}` : `/${item.link}`}>
                    {item.icon}
                    
                    <span className={styles.linkText}>{item.text}</span>
                  </NavLink>
                ))}
              </div>
              <div className='bottom-0 w-full bg-opacity-0  text-center'>
                <p className='text-xs text-darkTheme pt-2'>&copy; PriceCheck24 2025</p>
              </div>
            </div>


            <div className="mt-auto">
              {/* <div className="pt-6">
                <NavLink 
                className={styles.sideitem}
                to={`/logout`}>
                  <LogoutIcon/>
                  <span className={styles.linkText}>{'Log out'}</span>
                </NavLink>
              </div> */}
              <div className="bottom-0 w-full bg-opacity-0 pt-20 text-center">
                <p className="text-xs text-white pt-2">&copy; PriceCheck24 2025</p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
