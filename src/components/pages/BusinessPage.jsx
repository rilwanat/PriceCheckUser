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
import business from "../../assets/images/business.png";

import StarRatings from '../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import MoreVertIcon from '@mui/icons-material/MoreVert';

import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';


import Navbar from '../Navbar.jsx';
import Footer from '../Footer.jsx';

const BusinessPage = () => {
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
      
      <div className='w-full px-4 sm:px-16 md:px-32'>
        {/* <HeroCarousel /> */}
      </div>

{/* Who we are */}
      <div className="bg-lighterGreen ">
        <div className='flex flex-col px-4 sm:px-16 md:px-32'>
          <div className=" py-4 ">
                <div className='flex justify-start items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">PriceCheck24 Ltd</h2>

              </div>
                <div 
                // key={news.id} 
                className="flex flex-col bg-white w-full shadow-md rounded-xl ">
                      <img 
                      src={business} alt={''} 
                      className="w-full h-64 object-cover object-center rounded-xl" />
                      
                    </div>

            </div>




        <div class='flex sm:flex-row flex-col '>
          <div className='sm:w-4/6 w-full'>      
          <div className=" pb-16">
            <div className=" pb-4 ">
                
                <div 
                // key={news.id} 
                className="flex flex-col bg-white shadow-md rounded-xl ">
                     
                      <div className="p-4 flex flex-col ">
                        <div className='flex justify-between'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Who we are'}</h3>
                          <div>
                            <ShareIcon className='mr-4 text-darkTheme'/>
                            <BookmarkBorderOutlinedIcon className=' text-darkTheme' />
                          </div>
                        </div>
                          
                        
                        <div className='flex mb-2 items-center'>
                          <StarRatings rating={4} />
                          {/* <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/> */}
                          <p className='ml-2 text-darkTheme font-bold ' >4.8</p>
                          <p className=" text-gray-600 mb-1 ml-2 px-3 py-1 bg-textGreen rounded-xl w-fit text-sm">{'Wrte a Review'}</p>
                        </div>


                        <div className="flex gap-4 overflow-x-auto p-4">
      {newsData.map((src, index) => (
        <img
          key={index}
          src={src.image}
          alt={`img-${index}`}
          className="w-32 h-32 object-cover rounded-xl flex-shrink-0"
        />
      ))}
    </div>

    <div 
                // key={news.id} 
                className="flex flex-col bg-white border border-gray-200  rounded-xl mt-4 mb-8">
                      
                      <div className="p-4 grid gap-8 grid-cols-1 md:grid-cols-3 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'Category'}</p>
                          <p className="mb-2 font-bold text-darkTheme text-sm">{'Beauty and Health'}</p>
                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">{'Sub-Category'}</p>
                        <p className="mb-2 font-bold text-darkTheme text-sm">{'Cosmetics'}</p>
                        </div>
                        
                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">{'Business Type'}</p>
                        <p className="mb-2 font-bold text-darkTheme w-fit text-sm">{'Sole Proprietorship'}</p>
                        </div>
                                            
                      </div>
                    </div>




                        <h3 className="text-lg font-bold text-pcText mb-1">{'Description'}</h3>
                        <p className="text-sm text-gray-600 mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>

                        <div className="mt-2  border border-gray-300 rounded-lg bg-white">
                
                <div 
                // key={news.id} 
                className="flex flex-col bg-white shadow-md rounded-xl ">
                      
                      <div className="p-4 grid gap-8 grid-cols-1 md:grid-cols-3 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'State'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'Abuja, FCT'}</p>

                          <p className=" text-gray-600 text-sm">{'Business Phone Number'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'+234 901 234 5678'}</p>

                          <p className=" text-gray-600 text-sm">{'Business Hours'}</p>
                          <p className=" text-darkTheme text-sm">{'Mon: 8:00AM - 9:00PM'}</p>
                          <p className=" text-darkTheme text-sm">{'Tue: 8:00AM - 9:00PM'}</p>
                          <p className=" text-darkTheme text-sm">{'Wed: 8:00AM - 9:00PM'}</p>
                          <p className=" text-darkTheme text-sm">{'Thu: 8:00AM - 9:00PM'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'Fri: 8:00AM - 9:00PM'}</p>
                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">{'City'}</p>
                        <p className="mb-2 text-darkTheme text-sm">{'Maitama'}</p>

                        <p className=" text-gray-600 text-sm">{'Email Address'}</p>
                        <p className="mb-2 text-darkTheme text-sm">{'info@business.com'}</p>
                        </div>
                        
                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">{'Business Address'}</p>
                        <p className="mb-2 text-darkTheme w-fit text-sm">{'Farmers market maitama abuja'}</p>

                        <p className=" text-gray-600 w-fit text-sm">{'Business Owner'}</p>
                        <p className="mb-2 text-darkTheme w-fit text-sm">{'Price Check'}</p>
                        </div>
                                            
                      </div>
                    </div>
            </div>
                                             
                      </div>
                    </div>


                          {/* Product and Services */}
      <div className="bg-white mt-2">
        <div className=' '>      
          <div className=" py-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Products and Services</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl ">
                      <img src={product} alt={news.title} className="w-full h-32 object-cover rounded-xl" />
                      <div className="p-4 flex flex-col ">
                        <p className=" text-gray-600 mb-1 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Business'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                        </div>
                        <StarRatings rating={4} />
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>
                        <div className='flex justify-between mt-1'>
                          <p className="font-bold text-gray-600 mb-1   rounded-xl w-fit text-xs">{'Abuja, Nigeria'}</p>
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
        </div>
        <div className='sm:w-2/6 w-full  px-4 sm:px-16 md:px-4'>      
          <div className=" pb-16">
            <div className=" p-4  border border-gray-300 rounded-lg bg-white">
                <div className='flex  mb-2'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Services</h2>
                  {/* <h2 className="text-xs sm:text-sm bg-red-500 text-pcText flex justify-end cursor-pointer" style={{width: '100px'}} onClick={() => { navigate("/all-products-and-services") }}>Explore All</h2> */}
                </div>
                <p className=" text-gray-600 mb-4  w-fit text-sm">{'Find out what we do'}</p>
                <div 
                // key={news.id} 
                className="flex flex-col bg-white  rounded-xl ">
                      
                      <div className="pb-4 flex flex-col ">
                        <p className=" text-gray-600 mb-1  w-fit text-sm">{'Consulting'}</p>                        
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2">{'Whether you are seeking to purchase your dream abode, navigate the intricacies of commercial real estate, or maximize the potential of your investment portfolio.'}</p>
                        
                        <p className=" text-gray-600 mb-1  w-fit text-sm">{'Consulting'}</p>                        
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2">{'Whether you are seeking to purchase your dream abode, navigate the intricacies of commercial real estate, or maximize the potential of your investment portfolio.'}</p>
                        
                        <p className=" text-gray-600 mb-1  w-fit text-sm">{'Consulting'}</p>                        
                        <p className="text-sm text-darkTheme mb-4 line-clamp-2">{'Whether you are seeking to purchase your dream abode, navigate the intricacies of commercial real estate, or maximize the potential of your investment portfolio.'}</p>
                        
<div className="flex flex-col  items-center  mx-0 gap-2 mt-4"> 
          <a
            // href="/login"
            className=" bg-darkTheme text-white px-8 py-1.5 rounded-xl w-full  hover:bg-opacity-90 transition text-center"
            // onClick={() => setIsOpen(false)}
            >
            Contact Business
            </a>


           <a
            // href="/login"
            className=" bg-white text-darkTheme border-1 border-darkTheme px-8 py-1.5 rounded-xl w-full  hover:bg-opacity-90 transition text-center"
            // onClick={() => setIsOpen(false)}
            >
            Chat
            </a>
          </div>
                                            
                      </div>
                    </div>
            </div>
          </div>
        </div>
        </div>








                                  {/* Map Location */}
      <div className=" mt-2">
        <div className=' '>      
          <div className=" pb-8">
            <div className=" px-4 ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Map Location</h2>
                  {/* <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2> */}
                </div>
            </div>
            
                <div className="h-96">
                  <iframe
                    src="https://maps.google.com/maps?q=Abuja&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: '8px' }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>


          </div>
        </div>
      </div>



        </div>
      </div>


      

      {/* Similar Businesses */}
      <div className="bg-white">
        <div className=' px-4 sm:px-16 md:px-32'>      
          <div className=" py-16">
            <div className="  ">
                <div className='flex justify-between items-center mb-4'>
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Similar Businesses</h2>
                  <h2 className="text-xs sm:text-sm  text-pcText flex justify-end" style={{width: '100px'}}>Explore All</h2>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.slice(3).map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl ">
                      
<div className="relative flex gap-4">
  <div className="relative flex-1">
    <img
      src={product}
      alt={news.title}
      className="w-full h-48 object-cover rounded-xl"
    />
    
    <MoreVertIcon className="absolute top-3 right-3 p-1 bg-lighterGreen/80 rounded-lg hover:bg-white border-1 border-textGreen" />
    
  </div>

</div>
                      <div className="p-4 flex flex-col ">
                        
                        <div className='flex items-center'>
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Name of Business'}</h3>
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                          <p className=" text-gray-600 mb-1 px-3 ml-2 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>
                        </div>
                        {/* <StarRatings rating={4} /> */}
                        <p className="text-sm text-darkTheme mb-1 line-clamp-2">{'E Commerce'}</p>
                        {/* <div className='flex justify-start mt-1'>
                          <p className="font-bold text-gray-600 mb-1 px-3 bg-theme rounded-xl w-fit text-xs">{'OPEN'}</p>
                        </div>                         */}
                      </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      </div>

      
<Footer/> 
    </div>
  )
}

export default BusinessPage