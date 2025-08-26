import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import { navData } from './UserNavData';
import styles from './UserSideNavbar.module.css';

import logo from '../../assets/images/svg/logo.svg';

const AdminSideNav = ({ currentPageName }) => {
  const [open, setOpen] = useState(true);

  const MenuNavData = navData.filter(item => item.id >= 1 && item.id <= 11);//9);
  // const filteredNavData = navData.filter(item => item.id === 10 || item.id === 11);

  const toggleOpen = () => {
    setOpen(!open);
  };

  useEffect(() => {
    // Add any side effects or subscriptions here
  }, []);

  return (
    <div className={open ? styles.sidenav : styles.sidenavClosed}>
      <div className='flex '>
        <img className="ml-8 w-40 h-16 object-scale-down " src={logo} alt=""  />
      </div>
      <div className=' mt-0' style={{  }} > {/* relative h-screen */}
      {/* <button className={styles.menuBtn} onClick={toggleOpen}>
        {open ? <KeyboardDoubleArrowLeftIcon /> : <KeyboardDoubleArrowRightIcon />}
      </button> */}
      <div className=''>
        {MenuNavData.map((item) => (
          <NavLink 
            key={item.id} 
            className={`font-semibold ${currentPageName === item.text ? 'bg-darkTheme text-white' : ' text-pcTextGray'} ${styles.sideitem}`}
            to={`/${item.link}`}>
            {item.icon}
            {open ? <span className={styles.userSideitem}>{item.text}</span> : <div></div>}
          </NavLink>
        ))}
      </div>
      
      <div className='fixed bottom-0  text-center bg-white'>
        {/* <div>        
          {filteredNavData.map((item) => (
            <NavLink 
              key={item.id} 
              className={styles.sideitem} 
              to={isLive ? process.env.REACT_APP_API_SERVER_LIVE_URL + `/${item.link}` : `/${item.link}`}>
              {item.icon}
              {open ? <span className={styles.userSideitem}>{item.text}</span> : <div></div>}
            </NavLink>
          ))}
        </div> */}
        <div className='bottom-0 w-full  text-center bg-white ml-4'>
          <p className='text-xs text-darkTheme py-2' style={{ paddingLeft: '24px' }}>&copy; PriceCheck24 2025</p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default AdminSideNav;
