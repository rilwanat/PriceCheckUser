import React from 'react';
import { useNavigate } from 'react-router-dom';

import Appstore from "../../assets/images/svg/appstore.svg"; 
import Playstore from "../../assets/images/svg/playstore.svg"; 

import HeroCarousel from "../HeroCarousel";
import keyStatistics from "../../assets/images/key-statistics.png"; 

import { ArrowRight } from "lucide-react";
import image1 from "../../assets/images/business-presentation.png";
import image2 from "../../assets/images/woman-phone.png";
import image3 from "../../assets/images/confident-woman.png";

import product from "../../assets/images/product.jpg";

import StarRatings from '../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import Navbar from '../Navbar.jsx';
import Footer from '../Footer.jsx';

const HomePage = () => {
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
    <div >
      <Navbar/> 

      <div className='w-full px-4 sm:px-16 md:px-32 bg-lighterGreen'>
        <HeroCarousel />
      </div>

      {/* Most recent Product and Services */}
      <div className="bg-lighterGreen">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-16">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Most recent Product and Services</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end cursor-pointer" style={{width: '100px'}} onClick={() => { navigate("/all-products-and-services") }}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                     onClick={() => { navigate("/product-page") }}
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
                          <p className='text-sm text-gray-600'>Abuja, Nigeria</p>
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

      {/* Top Listed Businesses */}
      <div className="bg-lighterGreen">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Top Listed Businesses</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    onClick={() => { navigate("/business-page") }}
                    >
                      <img src={product} alt={news.title} className="w-full h-32 object-cover rounded-xl" />
                      <div className="p-4 flex flex-col ">
                        <p className=" text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Business'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <StarRatings rating={4} />
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-start mt-1'>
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



      {/* Top CV/Resume */}
      <div className="bg-lighterGreen">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Top CV/Resume</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    // onClick={() => { navigate("/business-page") }}
                    >
                      <img src={product} alt={news.title} className="w-full h-32 object-cover rounded-xl" />
                      <div className="p-4 flex flex-col ">
                        <div className='flex '>
                          <p className=" mr-2 text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                          <p className=" mr-2 text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        </div>
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Full Name'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <StarRatings rating={4} />
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'I am an experienced developer with over 4+ years o...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className='text-sm text-gray-600'>Abuja, Nigeria</p>
                          <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'Open to Work'}</p>
                        </div>                        
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Vacancies */}
      <div className="bg-lighterGreen">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Latest Vacancies</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    // onClick={() => { navigate("/business-page") }}
                    >
                      <div className='flex p-4 mb-0'>
                        <div className='bg-black w-[50px] h-[50px] rounded-lg mr-2'>

                        </div>
                        <div className='flex flex-col'>
                          <h2 className="text-lg sm:text-xl font-bold text-pcText">Business Name</h2>
                          <p className=" text-darkTheme   w-fit text-sm">{'Beauty Products'}</p>
                        </div>
                      </div>


                      {/* <img src={product} alt={news.title} className="w-full h-32 object-cover rounded-xl" /> */}
                      <div className="px-4 pb-4 flex flex-col ">                        
                        <div className='flex '>
                          <p className="mr-2 text-gray-600 mb-1 px-3 bg-textDarkerGreen rounded-xl w-fit text-sm">{'Full-Time'}</p>
                          <p className="mr-2 text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Remote'}</p>
                        </div>    
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Position'}</h3>
                          {/* <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/> */}
                        </div>
                        {/* <StarRatings rating={4} /> */}
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className='text-sm text-gray-600'>Abuja, Nigeria</p>
                          {/* <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'Open to Work'}</p> */}
                        </div>   
                        <div className='flex justify-between items-center mt-1'>
                          <p className='text-sm italic text-gray-600'>Posted # days ago</p>
                          <p className="font-bold text-gray-600 mb-1 px-4 py-2  bg-theme border-1 border-textDarkerGreen rounded-xl w-fit text-xs">{'Apply Now'}</p>
                        </div>                         
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="bg-lighterGreen">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Recent Jobs</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl cursor-pointer"
                    // onClick={() => { navigate("/business-page") }}
                    >
                      <div className='flex p-4 mb-0'>
                        <div className='bg-black w-[50px] h-[50px] rounded-lg mr-2'>

                        </div>
                        <div className='flex flex-col'>
                          <h2 className="text-lg sm:text-xl font-bold text-pcText">Business Name</h2>
                          <p className=" text-darkTheme   w-fit text-sm">{'Beauty Products'}</p>
                        </div>
                      </div>


                      {/* <img src={product} alt={news.title} className="w-full h-32 object-cover rounded-xl" /> */}
                      <div className="px-4 pb-4 flex flex-col ">                        
                        <div className='flex '>
                          <p className="mr-2 text-gray-600 mb-1 px-3 bg-textDarkerGreen rounded-xl w-fit text-sm">{'Full-Time'}</p>
                          <p className="mr-2 text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Remote'}</p>
                        </div>    
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Position'}</h3>
                          {/* <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/> */}
                        </div>
                        {/* <StarRatings rating={4} /> */}
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className='text-sm text-gray-600'>Abuja, Nigeria</p>
                          {/* <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'Open to Work'}</p> */}
                        </div>  
                        <div className='flex justify-between items-center mt-1'>
                          <p className='text-sm italic text-gray-600'>Posted # days ago</p>
                          <p className="font-bold text-gray-600 mb-1 px-4 py-2  bg-theme border-1 border-textDarkerGreen rounded-xl w-fit text-xs">{'Apply Now'}</p>
                        </div>                         
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>



      {/* Key Statistics */}
      <div className='w-full px-4 sm:px-16 md:px-32'>      
        <div className='w-full bg-lighterGreen p-8 my-4 rounded-xl flex flex-col sm:flex-row  sm:justify-center'>
        <div className='w-full  sm:mr-4'>
          <img src={keyStatistics} alt="" className="w-auto" />
        </div>

        <div className='w-full sm:ml-4 sm:mt-0 mt-4 flex flex-col px-8 py-4'>
          <p className='sm:text-4xl text-2xl' style={{ fontWeight: '600' }}>Key Statistics at a Glance</p>
          <p className='sm:text-sm text-xs mt-2 mb-8'>A comprehensive overview of directory</p>
          <div className='flex w-full justify-between mb-4'>
            <div className='flex flex-col'>
              <div className='sm:text-4xl text-2xl' style={{ fontWeight: '600' }}>30K</div>
              <div className='sm:text-sm text-xs'>Businesses Registered</div>
            </div>
            <div className='flex flex-col '>
              <div className='sm:text-4xl text-2xl' style={{ fontWeight: '600' }}>85%</div>
              <div className='sm:text-sm text-xs'>Conversion Rate</div>
            </div>
          </div>
          <div className='flex w-full justify-between mb-4'>
            <div className='flex flex-col'>
              <div className='sm:text-4xl text-2xl' style={{ fontWeight: '600' }}>500KM</div>
              <div className='sm:text-sm text-xs'>Products & Services Listed</div>
            </div>
            <div className='flex flex-col '>
              <div className='sm:text-4xl text-2xl' style={{ fontWeight: '600' }}>2K+%</div>
              <div className='sm:text-sm text-xs'>Monthly Users</div>
            </div>
          </div>
        </div>

        </div>
      </div>
      
      {/* Download PriceCheck24 */}
      <div className='w-full px-4 sm:px-16 md:px-32'>      
        <div className='w-full bg-theme py-12 my-4 rounded-xl flex flex-col items-center justify-center'>
        <p className='sm:text-4xl text-2xl mb-2' style={{  }}>Download PriceCheck24 App</p>
        <p className='sm:text-sm text-xs mb-2'>For on the go and easy access to listings, download app below</p>

        <div className="mt-6 flex gap-4">
                        <a href="/">
                            <img
                            className="h-12 w-auto"
                            src={Appstore}
                            alt="Appstore Download"
                            />
                        </a>
        
                        <a href="/">
                            <img
                            className="h-12 w-auto"
                            src={Playstore}
                            alt="Playstore download"
                            />
                        </a>
                      </div>

        </div>
      </div>

      <Footer/> 
    </div>
  )
}

export default HomePage