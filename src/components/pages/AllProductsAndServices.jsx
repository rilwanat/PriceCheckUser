import React from 'react';
import { useNavigate } from 'react-router-dom';

import Appstore from "../../assets/images/svg/appstore.svg"; 
import Playstore from "../../assets/images/svg/playstore.svg"; 

import keyStatistics from "../../assets/images/key-statistics.png"; 

import { ArrowRight } from "lucide-react";
import image1 from "../../assets/images/business-presentation.png";
import image2 from "../../assets/images/woman-phone.png";
import image3 from "../../assets/images/confident-woman.png";

import product from "../../assets/images/product.jpg";

import StarRatings from '../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';


import Navbar from '../Navbar.jsx';
import Footer from '../Footer.jsx';

const AllProductsAndServices = () => {
const navigate = useNavigate();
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
            }
          ];

  return (
    <div >
      <Navbar/> 


    <div className='w-full px-4 sm:px-16 md:px-32 bg-lighterGreen'>

      <div className='flex justify-start items-center my-4'>
        <h2 className="text-xl sm:text-2xl font-bold text-pcText">All Product and Services</h2>
      </div>

      <div className="w-full max-w-md mx-auto mb-4">
        <div className="flex items-center border border-gray-300 rounded-lg pl-4 pr-1 py-1 shadow-sm bg-white">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="flex-grow outline-none bg-transparent text-sm"
          />
          <button className="bg-darkTheme text-white text-sm px-6 py-2 rounded-lg hover:bg-theme cursor-pointer">
            Explore
          </button>
        </div>
      </div>



      
    <div className="flex w-full ">
      
      <div className="w-3/10 p-2  hidden sm:flex">
        <div className="w-full p-4 bg-white  rounded-lg space-y-6">
          {/* Location */}
          <div>
            <p className="text-sm font-bold text-gray-600">Location</p>
            <div className="mt-1 bg-lighterGreen rounded px-3 py-2 text-sm text-gray-700 cursor-pointer">
              Maitama, Abuja
            </div>
          </div>

          {/* Category */}
          <div>
            <p className="text-sm font-bold text-gray-600 mb-2">Category</p>
            <div className="space-y-1 text-sm text-gray-700">
              <details open className="group">
                <summary className="flex my-1 justify-between items-center cursor-pointer text-sm font-medium text-gray-700">Agriculture & Food
                <span className="transform transition-transform group-open:rotate-90"><ArrowForwardIosIcon style={{ width: '12px', height: '12px' }}/></span>
                </summary>
                <ul className="pl-4 cursor-pointer">
                  <li>Artisan</li>
                  <li>Art</li>
                  <li>Auto</li>
                </ul>
              </details>
              <details className="group">
                <summary className="flex my-1 justify-between items-center cursor-pointer text-sm font-medium text-gray-700">Health & Beauty
                <span className="transform transition-transform group-open:rotate-90"><ArrowForwardIosIcon style={{ width: '12px', height: '12px' }}/></span>
                </summary>
                <ul className="pl-4 cursor-pointer">
                  <li>Care</li>
                </ul>
              </details>
              <p className=' my-1 cursor-pointer'>House & Property</p>
            </div>
          </div>

          {/* Type */}
          <div>
            <p className="text-sm font-bold text-gray-600 mb-2">Type</p>
            <div className="space-y-1 text-sm text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className=' accent-theme'/> Business
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className=' accent-theme'/> CV
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className='accent-theme '/> Jobs Vacancies
              </label>
            </div>
          </div>

          {/* Rating */}
          <div>
            <p className="text-sm font-bold text-gray-600 mb-2">Rating</p>
            <div className="space-y-1 text-sm text-gray-700 cursor-pointer">
              {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex items-center gap-2">
              <input type="radio" name="rating" />
                {"★".repeat(stars)}{"☆".repeat(5 - stars)} <span className="text-gray-400">(40)</span>
              </label>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div>
            <p className="text-sm font-bold text-gray-600 mb-2">Brand</p>
            <input
              type="text"
              placeholder="Search brand"
              className="w-full border border-gray-400 rounded-lg px-3 py-1 mb-2 text-sm bg-gray-50"
            />
            <div className="space-y-1 text-sm text-gray-700 max-h-48 overflow-y-auto ">
            {['Swana', 'Hmw', 'Kia', 'Honda', 'Nexa', 'Volvo', 'Ferari', 'Acura', 'Meka'].map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className='cursor-pointer accent-theme my-1'/> {brand}
              </label>
            ))}
            </div>
          </div>
        </div>

      </div>
      
      
      <div className="sm:w-7/10 w-full bg-lighterGreen p-0">
        <div className="bg-lighterGreen">
          <div className='px-0 sm:px-2 '>      
          <div className=" py-4">
            <div className="px-0 sm:px-4 ">
                <div className='flex  justify-between items-start mb-4'>
                  <div className='flex items-center mb-2'>
                    <div className='text-xs pr-2 py-1 mr-1'>Filters:</div>
                    <div className="w-full  h-full flex items-center relative">
                      <select
                        id="filterSelect"
                        name="filterSelect"
                        className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 block w-full py-1 pl-4 pr-8 appearance-none"
                        onChange={(e) => {
                        // handleChange for 
                        }}
                      >
                        <option value="">Price</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <KeyboardArrowDownIcon style={{ color: '#254EDB', width: '20px', height: '20px' }}/>
                     </div>
                    </div>
                  </div>
                  <div className='flex items-center mb-2'>
                    <div className='text-xs pr-2 py-1 mr-1'>Sort:</div>
                    <div className="w-full  h-full flex items-center relative">
                      <select
                        id="filterSelect"
                        name="filterSelect"
                        className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 block w-full py-1 pl-4 pr-8 appearance-none"
                        onChange={(e) => {
                        // handleChange for 
                        }}
                      >
                        <option value="">Most Popular</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <KeyboardArrowDownIcon style={{ color: '#254EDB', width: '20px', height: '20px' }}/>
                     </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4'>
                  <div className='flex mb-2'>
                    <div className='text-xs px-2 py-1 bg-textGreen rounded-lg border-1 border-darkTheme cursor-pointer mr-1'>Name <CloseIcon style={{ width:'10px', height:'10px', }}/></div>
                    <div className='text-xs px-2 py-1 bg-textGreen rounded-lg border-1 border-darkTheme cursor-pointer mr-1'>Name <CloseIcon style={{ width:'10px', height:'10px', }}/></div>
                    <div className='text-xs px-2 py-1 bg-textGreen rounded-lg border-1 border-darkTheme cursor-pointer '>Name <CloseIcon style={{ width:'10px', height:'10px', }}/></div>
                  </div>
                  <h2 className="text-xs sm:text-sm  text-pcText flex sm:justify-end justify-start cursor-pointer" style={{width: '200px'}} >Showing 1 - ## of ## results</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    onClick={() => { navigate("/business-page") }}
                    >
                      <img src={product} alt={news.title} className="w-full h-48 object-cover rounded-xl" />
                      <div className="p-4 flex flex-col ">
                        <p className=" text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Business'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <StarRatings rating={4} />
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className='text-sm text-gray-600'>Lagos, Nigeria</p>
                          <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'OPEN'}</p>
                        </div>                        
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>

    {/* Similar Products/Services */}
    <div className="bg-lighterGreen">
        <div className=' px-0 '>      
          <div className=" py-16">
            <div className=" px-0 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Similar Products/Services</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end cursor-pointer" style={{width: '100px'}} onClick={() => { navigate("/all-products-and-services") }}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl "
                     onClick={() => { navigate("/business-page") }}
                     >
                      <img src={product} alt={news.title} className="w-full h-48 object-cover rounded-xl" />
                      <div className="p-4 flex flex-col ">
                        <p className=" text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Business'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <StarRatings rating={4} />
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className='text-sm text-gray-600'>Lagos, Nigeria</p>
                          <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'OPEN'}</p>
                        </div>                        
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>


    </div>
    </div>
  )
}

export default AllProductsAndServices