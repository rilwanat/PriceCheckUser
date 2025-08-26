import React, { useState, useEffect } from 'react';

import PriceCheck24HeaderHead from './PriceCheck24HeaderHead';
import UserSideNavbar from './UserSideNavbar';
import UserMobileNavbar from './UserMobileNavbar';


//
// import axiosInstance from '../../axiosConfig'; // Ensure the correct relative path
// import { setCookie } from '../../authUtils'; // Ensure the correct relative path
// import { jwtDecode } from 'jwt-decode';
// import { getCookie, deleteCookie } from '../../../authUtils'; // Import getCookie function
//


export default function PriceCheck24Header({ isLive, currentPageName }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);

  // // const storedAdminDetails = getCookie('adminDetails');
  // // const adminDetails = storedAdminDetails ? JSON.parse(storedAdminDetails) : null;
  // // // alert(JSON.stringify(adminDetails, null, 2));

  // const adminData = getCookie('pricecheck24-user-admin-details');
  // const parsedAdminData = JSON.parse(adminData);
  // // alert(JSON.stringify(adminData), null, 2);
  // // alert(JSON.stringify(parsedAdminData.data), null, 2);
  // // alert("1. " + parsedAdminData.data.fullname);


  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleResize = () => {
    setIsMobile(window.innerWidth <= 500);
  };

  return (
    <div>
      <div>
        {isMobile ? <UserMobileNavbar isLive={isLive} parsedAdminData={"parsedAdminData.data"} /> : <div></div>}
      </div>
      {/* <div className='flex w-full'>
        {isMobile ? <div></div> : <UserSideNavbar isLive={isLive} currentPageName={currentPageName} />}
        <div className='w-full'>
          {isMobile ? <div></div> : <PriceCheck24HeaderHead isLive={isLive} parsedAdminData={"parsedAdminData.data"} />}
        </div>
      </div> */}
    </div>
  );
}
