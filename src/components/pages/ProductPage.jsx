import React from 'react';
import { useNavigate } from 'react-router-dom';

import Appstore from "../../assets/images/svg/appstore.svg"; 
import Playstore from "../../assets/images/svg/playstore.svg"; 

import HeroCarousel from "../HeroCarousel.jsx";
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

const ProductPage = () => {
  const navigate = useNavigate();

  const reviews = Array(3).fill({
    name: 'John Doe',
    title: 'A must-have product',
    content:
      'Empowering health decisions, one capsule at a time! Capsule Insight empowers informed health decisions with concise and reliable information. It’s a valuable companion for health-conscious individuals.',
    rating: 4.5,
    date: '04-06-2024',
  });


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
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Shopping bags and Accessories</h2>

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
                          <h3 className="text-lg font-bold text-pcText mb-1">{'Product Overview'}</h3>
                          <div>
                            <ShareIcon className='mr-4 text-darkTheme'/>
                            <BookmarkBorderOutlinedIcon className=' text-darkTheme' />
                          </div>
                        </div>
                          
                        
                        <div className='flex mb-2 items-center'>
                          <StarRatings rating={4} />
                          <VerifiedIcon className='ml-2 text-darkTheme' style={{ width: '20px', height: '20px' }}/>
                          <p className=" text-gray-600 mb-1 ml-2 px-3 bg-textGreen rounded-xl w-fit text-sm">{'Wrte a Review'}</p>
                        </div>

                        <div 
                // key={news.id} 
                className="flex flex-col bg-white shadow-md rounded-xl my-2">
                      
                      <div className="p-4 grid gap-8 grid-cols-1 md:grid-cols-3 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'Location'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'Abuja, FCT'}</p>

                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">{'Sub Category'}</p>
                        <p className="mb-2 text-darkTheme text-sm">{'Cosmetics'}</p>
                        </div>
                        
                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">{'Posted'}</p>
                        <p className="mb-2 text-darkTheme w-fit text-sm">{'2 weeks ago'}</p>
                        </div>
                                            
                      </div>
                    </div>



                        <h3 className="text-lg font-bold text-pcText my-2">{'Description'}</h3>
                        <p className="text-sm text-gray-600 mb-1 line-clamp-2">{'Deals on all agro related products and food items...'}</p>

                        <div className="mt-2  border border-gray-300 rounded-lg bg-white">
                
                <div 
                // key={news.id} 
                className="flex flex-col bg-white shadow-md rounded-xl ">
                      
                      <div className="p-4 grid gap-8 grid-cols-1 md:grid-cols-3 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'Type'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'Abuja, FCT'}</p>

                          <p className=" text-gray-600 text-sm">{'Business Phone Number'}</p>
                          <p className="mb-2 text-darkTheme text-sm">{'+234 901 234 5678'}</p>
                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">{'Color'}</p>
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



            <div className=" mt-2">
        <div className=' '>      
          <div className=" py-8">
            <h3 className="text-lg font-bold text-pcText my-2">{'Map Location'}</h3>
            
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





            <div className="mt-8 mx-auto text-gray-800">
      <h3 className="text-lg font-bold text-pcText mb-1">{'Customer Reviews ' + '(##)'}</h3>
      <p className="text-sm text-gray-600 mb-1 line-clamp-2">Read Reviews from our satisfied customers. Share your experience with Us by clicking the below button!</p>
      

      <div className="flex w-full justify-between mt-4 gap-6">
        {/* Overall Rating */}


        <div className='flex w:4/6 flex-col'>
          <h1 className="text-4xl mb-4 font-bold">4.8</h1>
          <StarRatings rating={4} />

          <p className="text-sm text-darkTheme mb-2">From all verified purchases</p>
          <p className="text-sm text-gray-600 mb-2">Read Reviews from our satisfied customers. Share your experience with Us by clicking the below button!</p>
          
        </div>

        {/* Star Distribution */}
        <div className="flex w:2/6 flex-col justify-center text-sm px-4">
          {[
            { stars: 5, count: 5 },
            { stars: 4, count: 2 },
            { stars: 3, count: 1 },
            { stars: 2, count: 0 },
            { stars: 1, count: 0 },
          ].map(({ stars, count }) => (
            <div key={stars} className="flex items-center gap-2">
              <span className='text-sm w-[60px]'>{stars} Stars</span>
              <div className="w-50 h-1.5 bg-gray-200 rounded">
                <div className="h-full bg-gray-800 rounded" style={{ width: `${(count / 5) * 100}%` }}></div>
              </div>
              <span>{count}</span>
            </div>
          ))}
        </div>

      </div>


<h3 className="mt-4 text-lg font-bold text-pcText mb-1">From all verified purchases</h3>
      <p className="text-sm text-gray-600 mb-1 line-clamp-2">Read Reviews from our satisfied customers. Share your experience with Us by clicking the below button!</p>
      



      {/* Reviews */}
      <div className="mt-4 space-y-4">
        {reviews.map((review, index) => (
          <div key={index} className="bg-green-50 p-4 rounded-lg ">
            <h3 className="text-sm mb-1">{review.name}</h3>
            <div className='flex justify-between'>
            <p className="" style={{ fontWeight: '600' }}>{review.title}</p>
            <div className="flex items-center gap-1 text-gray-900 text-lg">
              {'★'.repeat(Math.floor(review.rating)) + (review.rating % 1 ? '☆' : '')}
              <span className="text-sm text-gray-700 ml-2">{review.rating}</span>
            </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{review.content}</p>
            <p className="text-xs text-gray-400 mt-2">{review.date}</p>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <div className="mt-6 text-center">
        <button className="px-8 py-2 border border-gray-400 rounded-full text-sm hover:bg-gray-100 cursor-pointer">See More</button>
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
                  <div className='bg-black w-[50px] h-[50px] rounded-lg mr-2'>

                  </div>
                  <div className='flex flex-col'>
                    <h2 className="text-lg sm:text-xl font-bold text-pcText">PriceCheck24</h2>
                    <p className=" text-darkTheme mb-4  w-fit text-sm">{'Beauty Products'}</p>
                  </div>                 

                  </div>

                  

                
                <div 
                // key={news.id} 
                className="flex flex-col bg-white  rounded-xl ">
                      
                      <div className="pb-4 flex flex-col ">
                        
                        <a
            // href="/login"
            className=" bg-theme text-darkTheme px-8 py-1.5 rounded-xl w-full  hover:bg-opacity-90 transition text-center  text-sm"
            // onClick={() => setIsOpen(false)}
            >
            Request a Call back
            </a>

            <p className=" text-gray-600 mt-4 mb-1  w-fit text-sm">{'Price'}</p>                        
                        <p className="text-lg text-darkTheme mb-4 font-bold line-clamp-2">
                          NGN 15,870
                          </p>
               






                        
<div className="flex flex-col  items-center  mx-0 gap-2 mt-4"> 
          <a
            // href="/login"
            className=" bg-darkTheme text-white px-8 py-1.5 rounded-xl w-full  hover:bg-opacity-90 transition text-center  text-sm"
            // onClick={() => setIsOpen(false)}
            >
            Show Contact
            </a>

<div className='flex justify-start w-full'>
  <p className=" text-gray-600 mt-4 mb-1   text-sm">{'Have a Complaint?'}</p>
  </div>  


           <a
            // href="/login"
            className=" bg-white text-darkTheme border-1 border-darkTheme px-8 py-1.5 rounded-xl w-full  hover:bg-opacity-90 transition text-center text-sm"
            // onClick={() => setIsOpen(false)}
            >
            File a Complaint
            </a>
            

            <div className='flex justify-between w-full'>
  <div className='flex flex-col'>
    <p className=" text-gray-600 mt-4 mb-1   text-xs">{'Response time'}</p>
    <p className=" text-gray-600 font-bold mb-1   text-xs">{'20 minutes'}</p>
  </div>

  <div className='flex flex-col'>
    <p className=" text-gray-600 mt-4 mb-1   text-xs">{'Response rate'}</p>
    <p className=" text-gray-600 font-bold mb-1   text-xs">{'98%'}</p>
  </div>
  </div>  


          </div>


          <div 
                // key={news.id} 
                className="flex flex-col bg-lighterGreen rounded-xl my-2">
                      
                      <div className="p-2 ">
                        <h2 className="text-sm  font-bold text-pcText mb-2">Safety Tips</h2>
                        <ul className='ml-4 list-disc'>
                          <li className='text-xs text-gray-600'>Avoid paying in advance, even for delivery</li>
                          <li className='text-xs text-gray-600'>Avoid paying in advance, even for delivery</li>
                          <li className='text-xs text-gray-600'>Avoid paying in advance, even for delivery</li>
                          <li className='text-xs text-gray-600'>Avoid paying in advance, even for delivery</li>
                          <li className='text-xs text-gray-600'>Avoid paying in advance, even for delivery</li>
                        </ul>
                                     
                      </div>
                    </div>


                                            
                      </div>
                    </div>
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
                  <h2 className="text-xl sm:text-2xl font-bold text-pcText">Top Listed Businesses</h2>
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
                        
                        <p className=" text-gray-600 mb-1 px-3 ml-0 bg-textGreen rounded-xl w-fit text-sm">{'Category'}</p>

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

      <Footer/> 
    </div>
  )
}

export default ProductPage