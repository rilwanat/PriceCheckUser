import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


import image1 from "../../../assets/images/business-presentation.png";
import image2 from "../../../assets/images/woman-phone.png";
import image3 from "../../../assets/images/confident-woman.png";
import product from "../../../assets/images/product.jpg";


import PriceCheck24Header from '../../navbar/PriceCheck24Header';
import PriceCheck24HeaderHead from '../../navbar/PriceCheck24HeaderHead';
import UserSideNavbar from '../../navbar/UserSideNavbar';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


const DashboardPage = () => {
  const navigate = useNavigate();
  const currentPageName = "Dashboard";

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);
  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 500);
  };


  const [activeTab, setActiveTab] = useState("profile");

  const newsData = [
            {
              id: 1,
              image: [image1],
              title: "Community Outreach Program Expands",
              description: "Our outreach program now covers 3 new districts, bringing more support to underserved areas.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            },
            {
              id: 2,
              image: [image2],
              title: "Beta Together Featured in Local Media",
              description: "We’re proud to be recognized by City News for our innovative approach to crowdfunding for good.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            },
            {
              id: 3,
              image: [image3],
              title: "New Volunteer Opportunities Available",
              description: "Join our passionate team of volunteers and help us make real, measurable impact in your community.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            },
            {
              id: 4,
              image: [image1],
              title: "Community Outreach Program Expands",
              description: "Our outreach program now covers 3 new districts, bringing more support to underserved areas.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            },
            {
              id: 5,
              image: [image2],
              title: "Beta Together Featured in Local Media",
              description: "We’re proud to be recognized by City News for our innovative approach to crowdfunding for good.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            },
            {
              id: 6,
              image: [image3],
              title: "New Volunteer Opportunities Available",
              description: "Join our passionate team of volunteers and help us make real, measurable impact in your community.",
              link: "#",
              name: "John Doe",
              action: "Transfer",
              date: "2023-10-01",
            }
          ];


  return (
    <div>
      <PriceCheck24Header currentPageName={currentPageName}/>

      <div className='flex'>
      {isMobile ? <div></div> : <UserSideNavbar isLive={null} currentPageName={currentPageName} />}


        <div className='w-full rounded-lg'>
          <div className='w-full'>
            {isMobile ? <div></div> : <PriceCheck24HeaderHead isLive={null} parsedAdminData={"parsedAdminData.data"} />}
          </div>
        
          <div className=' p-4 rounded-lg m-2'>
            <h3 className="text-lg font-bold text-pcText mt-2">Welcome, User</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Manage your business, explore services, or apply for jobs—all in one place!</p>
          </div>

          <div className='p-4 rounded-lg border border-gray-400 mx-6'>
            
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">   

                                     <div className="rounded-lg px-4 py-4 flex my-2 mx-1 border border-gray-200 text-black   cursor-pointer" 
                                      // onClick={() => setActiveTab(1)}
                                      >
                                        <div className="flex flex-col w-full">
                                          <p className="text-xs text-gray-600 mb-2 ">Total Businesses</p>
                                          <div className=" flex justify-between items-center w-full h-full py-2">
                                            <p className="text-xl fonr-bold text-gray-600 mb-1 ">#</p>
                                            <p className='px-2 py-1 rounded-lg bg-textGreen text-xs  text-pcTextGray' style={{  }}>
                                                +
                                                </p>                          
                                          </div>
                                        </div>
                                      </div>

                                     <div className="rounded-lg px-4 py-4 flex my-2 mx-1 border border-gray-200 text-black   cursor-pointer" 
                                      // onClick={() => setActiveTab(1)}
                                      >
                                        <div className="flex flex-col w-full">
                                          <p className="text-xs text-gray-600 mb-2 ">Total Busines View</p>
                                          <div className=" flex justify-between items-center w-full h-full py-2">
                                            <p className="text-xl fonr-bold text-gray-600 mb-1 ">#</p>
                                            <p className='px-2 py-1 rounded-lg bg-textGreen text-xs  text-pcTextGray' style={{  }}>
                                                +230
                                                </p>                          
                                          </div>
                                        </div>
                                      </div>

                                     <div className="rounded-lg px-4 py-4 flex my-2 mx-1 border border-gray-200 text-black   cursor-pointer" 
                                      // onClick={() => setActiveTab(1)}
                                      >
                                        <div className="flex flex-col w-full">
                                          <p className="text-xs text-gray-600 mb-2 ">Total Engagements</p>
                                          <div className=" flex justify-between items-center w-full h-full py-2">
                                            <p className="text-xl fonr-bold text-gray-600 mb-1 ">#</p>
                                            <p className='px-2 py-1 rounded-lg bg-textGreen text-xs  text-pcTextGray' style={{  }}>
                                                Paid
                                                </p>                          
                                          </div>
                                        </div>
                                      </div>

                                      <div className="rounded-lg px-4 py-4 flex my-2 mx-1 border border-gray-200 text-black   cursor-pointer" 
                                      // onClick={() => setActiveTab(1)}
                                      >
                                        <div className="flex flex-col w-full">
                                          <p className="text-xs text-gray-600 mb-2 ">Total Ad Campaigns</p>
                                          <div className=" flex justify-between items-center w-full h-full py-2">
                                            <p className="text-xl fonr-bold text-gray-600 mb-1 ">#</p>
                                            <p className='px-2 py-1 rounded-lg bg-textGreen text-xs  text-pcTextGray' style={{  }}>
                                                2K Clicks
                                                </p>                          
                                          </div>
                                        </div>
                                      </div>
            
                                  
                                    </div>


</div>



<div className='flex flex-col sm:flex-row mt-4  mx-6'>
            
            <div className="rounded-lg border border-gray-400 w-full md:w-3/5 lg:w-3/5  mt-2 md:px-4 md:mr-2 p-4 ">
              <div className="">X</div>
            </div>
            <div className="rounded-lg border border-gray-400 w-full md:w-2/5 lg:w-2/5  mt-2 md:px-4 md:ml-2 p-4 bg-lighterGreen">
              
              <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className="flex w-full items-center justify-between  bg-">
                                    <div className="text-s font-bold pr-2">Recent Messages</div>
                                    <p style={{fontSize: '12px' }}>See All</p>
                                </div>
                                
                            </div>
                            <div>
                                {newsData.map((requestData, index) => (
                                    <div key={index} 
                                    className='flex justify-between rounded-lg my-2 py-1 ' style={{ }}
                                    // onClick={(e) => navigateToAppointments()}
                                    >
                                    <div className='flex'>
                                    
                                    <img className='mr-2 rounded-full border-2 border-white' style={{ width: '36px', height: '36px', }}
                                      src={requestData.image}
                                      />


                                    
                                            <div className='flex flex-col'>
                                              <p className='font-semibold' style={{fontSize: '14px', }}>{requestData.name}</p>
                                              <p style={{fontSize: '10px'}}>{requestData.action}</p>                                              
                                            </div>
                                      </div>
                                      <div className='flex flex-col items-end'>
                                      <p style={{fontSize: '12px', fontWeight: 'bold' }}>{requestData.date}</p>
                                      </div>

                                      
                                      
                                      
                                      
                                  </div>
                                    ))}
                            </div>
                        
                                    
            </div>




</div>



          

        </div>
      </div>



    </div>
  )
}

export default DashboardPage