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


const UserCampaignsPage = () => {
  const navigate = useNavigate();
  const currentPageName = "Campaigns";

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


  const [activeTab, setActiveTab] = useState("allcampaigns");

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



         const [isDataloading, setIsDataLoading] = useState(true);
      const [campaigns, setCampaignsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(30);
    const [totalItems, setTotalItems] = useState(campaigns ? campaigns.length : 0);
    const [searchQuery, setSearchQuery] = useState('');
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
    };
    const filteredCampaigns = (campaigns || []).filter((request) =>
    request.voter.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.voter_email.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.nominee.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.device.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.voted_time.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.registration_date.includes(searchQuery.toLowerCase()) 
    || request.location.toLowerCase().includes(searchQuery.toLowerCase()) 
    || request.vote_weight.toLowerCase().includes(searchQuery.toLowerCase()) 
    // || request.tags && request.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) 
    // || request.categories && request.categories.some(category => category.toLowerCase().includes(searchQuery.toLowerCase()))
    // || request.price.includes(searchQuery)
);
const totalFilteredItems = filteredCampaigns.length;
const totalFilteredPages = Math.ceil(totalFilteredItems / itemsPerPage);
const indexOfLastFilteredItem = currentPage * itemsPerPage;
const indexOfFirstFilteredItem = indexOfLastFilteredItem - itemsPerPage;
const currentFilteredCampaigns = filteredCampaigns.slice(
  indexOfFirstFilteredItem,
  indexOfLastFilteredItem
);
let countFiltered = indexOfFirstFilteredItem + 1;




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
            activeTab === "allcampaigns" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("allcampaigns")}
        >
          All Campaigns
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "running" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("running")}
        >
          Running
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "draft" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("draft")}
        >
          Draft
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "completed" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("completed")}
        >
          Completed
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "failed" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("failed")}
        >
          Failed
        </button>
      </div>


<div className='rounded-lg bg-lighterGreen p-4 mt-4'>
  

{activeTab === "allcampaigns" && (
  <div className="mt-0">
    <div className="bg-lighterGreen">

      <div className='flex w-full'>
  <div className="w-full">
    
      <div className='' style={{ width: '100%' }}>
        
          
            <div className="flex flex-col overflow-x-auto">
              <div className="">
                <div className="inline-block min-w-full py-0">
                  
                    <div className='overflow-x-auto mt-0'>
                      {
                        // isDataloading ? <Loading />
                        // : 
                        <table className='min-w-full bg-white shadow-md overflow-hidden'>
                          {/* Table Header */}
                          <thead className='text-xs'>
                            <tr>
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                Name of Campaign
                              </th>
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                Budget
                              </th>
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                Payment Type
                              </th>
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                End Date
                              </th>
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                Status
                              </th>
                             
                              <th style={{}} className='px-2 py-3 border-b border-gray-300 text-left leading-4 text-pcTextGray tracking-wider'>
                                More
                              </th>
                            </tr>
                          </thead>

                          {
                            <tbody className='text-xs'>
                              {currentFilteredCampaigns.map((campaign, index) => (
                                <tr 
                                  key={campaign.id} 
                                  className={index % 2 === 0 ? 'bg-white' : 'bg-softTheme'}
                                  // onClick={(e) => handleNominationRowClick(nomination.user, e)} 
                                  style={{ cursor: "pointer" }}
                                >
                                  <td className='px-2 py-4 whitespace-no-wrap border-b border-gray-200'>
                                    {countFiltered++}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200 cursor-pointer">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                  <td className="px-2 py-4 whitespace-no-wrap border-b border-gray-200">
                                    {/* {campaign.} */}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          }
                        </table>
                      }
                    </div>
                  
                </div>
              </div>
            </div>
          
        
      </div>
    
  </div>
</div>
        
        
      </div>
  </div>
)}

{activeTab === "running" && (
<></>
)}

{activeTab === "draft" && (
<></>
)}

{activeTab === "completed" && (
<></>
)}

{activeTab === "failed" && (
<></>
)}
</div>


</div>




          

        </div>
      </div>



    </div>
  )
}

export default UserCampaignsPage