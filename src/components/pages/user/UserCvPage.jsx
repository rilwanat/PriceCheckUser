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


const UserCvPage = () => {
  const navigate = useNavigate();
  const currentPageName = "My CV";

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


  const [activeTab, setActiveTab] = useState("mycv");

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
            <h3 className="text-lg font-bold text-pcText mt-2">My CV</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Craft and Manage your CVs</p>
          </div>

          <div className='p-4'>

          

<div className="flex space-x-6 mt-4 border-b border-gray-300">
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "mycv" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("mycv")}
        >
          My CV
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "draft" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("draft")}
        >
          Draft
        </button>
        
      </div>


<div className='rounded-lg bg-lighterGreen p-4 mt-4'>
  


{activeTab === "mycv" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <div className="py-2 flex flex-col bg-red-200">

                        

                      </div>
                    </div>
                ))}
                </div>
      </div>
  </div>
)}

{activeTab === "draft" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <div className="py-2 flex flex-col bg-red-200">

                        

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

export default UserCvPage