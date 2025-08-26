import React from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelIcon from '@mui/icons-material/Cancel';
import { Zoom } from '@mui/material';

// import { useNavigate, useLocation, useParams } from 'react-router-dom';

import InfoIcon from '@mui/icons-material/Info';

const customModalStyles = {
  content: {
    maxHeight: '480px',
    maxWidth: '480px',
    margin: 'auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: '30px',
    zIndex: 5000,
  },
};

const JobsVacancyNotificationModal = ({ isOpen, onRequestClose, notificationType, notificationTitle, notificationMessage, gotoPage }) => {

      const navigate = useNavigate();
      // alert(notificationMessage);

//       const parts = notificationMessage.split("#");
// const mainMessage = parts[0];
// const details = parts.slice(1);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Notification"
      style={customModalStyles}
    >
      <div className="flex flex-col w-full px-4 pt-4 z-7000">
        <div className='flex justify-center mt-4'>
          {
          notificationType === null ?
                      <InfoIcon className='text-theme' style={{ width: '64px', height: '64px' }}/> 
                       :
          notificationType === true ? 
            <CheckCircleIcon className='text-darkTheme' style={{ width: '64px', height: '64px' }}/> : 
            <CancelIcon className='text-red-500' style={{ width: '64px', height: '64px' }}/>
          }
        </div>

        <div className='flex flex-col  w-full my-4 '>
  
    <div className='mb-2 text-center font-semibold text-xl'>{notificationTitle}</div>
    <div className='flex flex-col items-start justify-center text-center text-sm text-gray-600 w-full'>
    {/* {details.map((item, index) => (
      <div key={index} className='flex items-center justify-center mt-1 w-full text-center'>
        <span className='text-center'>{item}</span>
      </div>
    ))} */}
    {notificationMessage}
  </div>
</div>

        <div className='flex flex-col items-center'>
          {/* <div 
            onClick={() => {
              onRequestClose();
              // if (mainMessage == ".") { 
              //   window.location.reload(true);
              //   gotoPage("");
              // }

            }}
            style={{  }}
            className='bg-white text-darkTheme border border-darkTheme text-center w-full rounded-lg px-4 py-2 text-sm cursor-pointer mx-1 mb-2'>
            Add Services
          </div>
          <div 
            onClick={() => {
              onRequestClose();
              // if (mainMessage == ".") { 
              //   window.location.reload(true);
              //   gotoPage("");
              // }

            }}
            style={{  }}
            className='text-center w-full border border-theme bg-theme rounded-lg px-4 py-2  text-sm cursor-pointer mx-1 mb-2'>
            Promote this Business
          </div> */}
          <div 
            onClick={() => {
              onRequestClose();
              // if (mainMessage == ".") { 
              //   window.location.reload(true);
                navigate("/user-dashboard");
              // }

            }}
            style={{  }}
            className='text-center w-full border* text-white border-darkTheme bg-darkTheme rounded-lg px-4 py-2 text-sm cursor-pointer mx-1 mb-2'>
            View in your dashboard
          </div>

        </div>
      </div>
    </Modal>
  );
};

export default JobsVacancyNotificationModal;
