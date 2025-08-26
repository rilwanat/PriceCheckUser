import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import image1 from "../../../assets/images/business-presentation.png";
import image2 from "../../../assets/images/woman-phone.png";
import image3 from "../../../assets/images/confident-woman.png";
import product from "../../../assets/images/product.jpg";
import product2 from "../../../assets/images/product2.png";


import StarRatings from '../../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import PriceCheck24Header from '../../navbar/PriceCheck24Header';
import PriceCheck24HeaderHead from '../../navbar/PriceCheck24HeaderHead';
import UserSideNavbar from '../../navbar/UserSideNavbar';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


const UserProductsServicesPage = () => {
  const navigate = useNavigate();
  const currentPageName = "Products & Services";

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
        
          {/* <div className=' p-4 rounded-lg m-2'>
            <h3 className="text-lg font-bold text-pcText mt-2">Products and Services</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Add new business to your listings</p>
          </div> */}
          <div className=' p-4 rounded-lg m-2'>
            <div className='flex justify-between'>
<h3 className="text-lg font-bold text-pcText mt-2">Products and Services</h3>
              <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[240px] h-full mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        onClick={() => navigate("/user-products-services-create-new")}
                                      >
                                        Add New Product/Service
                                      </a>
            </div>
            
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Add new business to your listings</p>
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
            activeTab === "closed" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("closed")}
        >
          Closed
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
  

{activeTab === "active" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <img src={product2} alt={news.title} className="w-full h-48 object-cover rounded-xl" />
                      <div className="py-2 flex flex-col ">
                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">{'Product Name'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <p className="text-sm text-darkTheme mb-0 line-clamp-2">Beauty Product</p>
                        
                      </div>
                    </div>
                ))}
                </div>
      </div>
  </div>
)}

{activeTab === "closed" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <img src={product2} alt={news.title} className="w-full h-48 object-cover rounded-xl" />
                      <div className="py-2 flex flex-col ">
                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">{'Product Name'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <p className="text-sm text-darkTheme mb-0 line-clamp-2">Beauty Product</p>
                        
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
                {newsData.map((news) => (
                    <div key={news.id} className="p-4 flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    //  onClick={() => { navigate("/product-page") }}
                    >
                      <img src={product2} alt={news.title} className="w-full h-48 object-cover rounded-xl" />
                      <div className="py-2 flex flex-col ">
                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-0">{'Product Name'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <p className="text-sm text-darkTheme mb-0 line-clamp-2">Beauty Product</p>
                        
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

export default UserProductsServicesPage