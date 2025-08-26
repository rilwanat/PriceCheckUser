import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import image1 from "../../../assets/images/business-presentation.png";
import image2 from "../../../assets/images/woman-phone.png";
import image3 from "../../../assets/images/confident-woman.png";
import product from "../../../assets/images/product.jpg";
import product2 from "../../../assets/images/product2.png";


import StarRatings from '../../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import PriceCheck24Header from '../../navbar/PriceCheck24Header.jsx';
import PriceCheck24HeaderHead from '../../navbar/PriceCheck24HeaderHead.jsx';
import UserSideNavbar from '../../navbar/UserSideNavbar.jsx';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


const UserJobRequestsPage = () => {
  const navigate = useNavigate();
  const currentPageName = "Job Requests";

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


  const [activeTab, setActiveTab] = useState("active");

  const newsData = [
          {
            id: 1,
            image: [image1],
            title: "Community Outreach Program Expands",
            description: "Our outreach program now covers 3 new districts, bringing more support to underserved areas.",
            link: "#"
          },
          {
            id: 2,
            image: [image2],
            title: "Beta Together Featured in Local Media",
            description: "We’re proud to be recognized by City News for our innovative approach to crowdfunding for good.",
            link: "#"
          },
          {
            id: 3,
            image: [image3],
            title: "New Volunteer Opportunities Available",
            description: "Join our passionate team of volunteers and help us make real, measurable impact in your community.",
            link: "#"
          },
          {
            id: 4,
            image: [image1],
            title: "Community Outreach Program Expands",
            description: "Our outreach program now covers 3 new districts, bringing more support to underserved areas.",
            link: "#"
          },
          {
            id: 5,
            image: [image2],
            title: "Beta Together Featured in Local Media",
            description: "We’re proud to be recognized by City News for our innovative approach to crowdfunding for good.",
            link: "#"
          },
          {
            id: 6,
            image: [image3],
            title: "New Volunteer Opportunities Available",
            description: "Join our passionate team of volunteers and help us make real, measurable impact in your community.",
            link: "#"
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
            <h3 className="text-lg font-bold text-pcText mt-2">Job Requests</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">See available job requests that matches your expertise</p>
          </div>

          <div className='p-4'>

          

<div className="flex space-x-6 mt-4 border-b border-gray-300">
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "active" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("active")}
        >
          Active
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "engaged" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("engaged")}
        >
          Engaged
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "expired" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("expired")}
        >
          Expired
        </button>
      </div>


<div className='rounded-lg bg-lighterGreen p-4 mt-4'>
  

{activeTab === "active" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <div className="py-2 flex flex-col ">

                        <div className='flex items-center mb-2'>
                          <div className='flex items-center justify-center px-1 py-1 bg-theme rounded-xl w-[80px] mr-2'>
                            <h3 className="text-xs text-pcText mb-0">Open</h3>
                          </div>
                          <div className='flex items-center justify-center px-1 py-1 bg-lighterGreen border border-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Temporary</h3>
                          </div>
                          </div>

                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">Plumber Needed</h3>
                        </div>
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Deken Lab Global Ltd</p>
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2 ">Abuja</p>


                        <div className='flex'>
                          <h3 className="text-lg font-bold text-pcText mb-0">NGN 250,000</h3>
                          <h3 className="text-lg text-pcText mb-0 ml-1">per Month</h3>
                          <div className='flex items-center justify-center ml-2 px-1 py-1 bg-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Full Time</h3>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-1 line-clamp-2">Responsible for crafting user-centered designs for digital products like websites, mobile apps, and...</p>

                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Posted 2 days ago</p>
                        
                      </div>
                    </div>
                ))}
                </div>
      </div>
  </div>
)}

{activeTab === "engaged" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <div className="py-2 flex flex-col ">

                        <div className='flex items-center mb-2'>
                          <div className='flex items-center justify-center px-1 py-1 bg-theme rounded-xl w-[80px] mr-2'>
                            <h3 className="text-xs text-pcText mb-0">Open</h3>
                          </div>
                          <div className='flex items-center justify-center px-1 py-1 bg-lighterGreen border border-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Full Time</h3>
                          </div>
                          </div>

                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">Designer (Remote)</h3>
                        </div>
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Deken Lab Global Ltd</p>
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2 ">Abuja</p>


                        <div className='flex'>
                          <h3 className="text-lg font-bold text-pcText mb-0">NGN 250,000</h3>
                          <h3 className="text-lg text-pcText mb-0 ml-1">per Month</h3>
                          <div className='flex items-center justify-center ml-2 px-1 py-1 bg-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Full Time</h3>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-1 line-clamp-2">Responsible for crafting user-centered designs for digital products like websites, mobile apps, and...</p>

                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Posted 2 days ago</p>
                        
                      </div>
                    </div>
                ))}
                </div>
      </div>
  </div>
)}

{activeTab === "expired" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <div className="py-2 flex flex-col ">

                        <div className='flex items-center mb-2'>
                          <div className='flex items-center justify-center px-1 py-1 bg-theme rounded-xl w-[80px] mr-2'>
                            <h3 className="text-xs text-pcText mb-0">Open</h3>
                          </div>
                          <div className='flex items-center justify-center px-1 py-1 bg-lighterGreen border border-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Full Time</h3>
                          </div>
                          </div>

                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">Designer (Remote)</h3>
                        </div>
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Deken Lab Global Ltd</p>
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2 ">Abuja</p>


                        <div className='flex'>
                          <h3 className="text-lg font-bold text-pcText mb-0">NGN 250,000</h3>
                          <h3 className="text-lg text-pcText mb-0 ml-1">per Month</h3>
                          <div className='flex items-center justify-center ml-2 px-1 py-1 bg-theme rounded-xl w-[80px]'>
                            <h3 className="text-xs text-pcText mb-0">Full Time</h3>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-1 line-clamp-2">Responsible for crafting user-centered designs for digital products like websites, mobile apps, and...</p>

                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">Posted 2 days ago</p>
                        
                      </div>
                    </div>
                ))}
                </div>
      </div>
  </div>
)}
</div>


</div>




          

        </div>
      </div>



    </div>
  )
}

export default UserJobRequestsPage