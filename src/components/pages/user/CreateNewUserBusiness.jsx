import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import image1 from "../../../assets/images/business-presentation.png";
import image2 from "../../../assets/images/woman-phone.png";
import image3 from "../../../assets/images/confident-woman.png";
import product from "../../../assets/images/product.jpg";


import StarRatings from '../../widgets/StarRatings.jsx';
import VerifiedIcon from '@mui/icons-material/Verified';

import PriceCheck24Header from '../../navbar/PriceCheck24Header.jsx';
import PriceCheck24HeaderHead from '../../navbar/PriceCheck24HeaderHead.jsx';
import UserSideNavbar from '../../navbar/UserSideNavbar.jsx';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

import SearchIcon from '@mui/icons-material/Search';

import BusinessNotificationModal from '../../modals/BusinessNotificationModal.jsx';

const CreateNewUserBusiness = () => {
  const navigate = useNavigate();
  const currentPageName = "My Business";



        //notification modal
          const [notificationType, setNotificationType] = useState(false);
          const [notificationTitle, setNotificationTitle] = useState("");
          const [notificationMessage, setNotificationMessage] = useState("");
          const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
          const openNotificationModal = (type, title, message) => {
            setNotificationType(type);
            setNotificationTitle(title);
            setNotificationMessage(message);
        
            setIsNotificationModalOpen(true);
          };
          const closeNotificationModal = () => {
            setIsNotificationModalOpen(false);
          };
          //notification modal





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

  const newsData = [
          {
            id: 1,
            image: [image1],
            title: "Business details",
            description: "Fill out these details and get your campaign ready",
            link: "#"
          },
          {
            id: 2,
            image: [image2],
            title: "Business Information",
            description: "How customers can connect with you.",
            link: "#"
          },
          {
            id: 3,
            image: [image3],
            title: "Business KYC (Optional)",
            description: "Upload images of your product or services.",
            link: "#"
          },
          {
            id: 4,
            image: [image1],
            title: "Review Business",
            description: "Double check your Business is ready to go!",
            link: "#"
          }
        ];


        const [selectedTab, setSelectedTab] = useState(1);

  return (
    <div>
      <PriceCheck24Header currentPageName={currentPageName}/>

      <div className='flex'>
      {/* {isMobile ? <div></div> : <UserSideNavbar isLive={null} currentPageName={currentPageName} />} */}


        <div className='w-full rounded-lg bg-pcBackgroundGray'>
          <div className='w-full'>
            {isMobile ? <div></div> : <PriceCheck24HeaderHead isLive={null} parsedAdminData={"parsedAdminData.data"} />}
          </div>
        
        
        
<div className=" mx-auto px-4 sm:px-16 md:px-32">



<div className='flex flex-col sm:flex-row mt-4  mx-6  '>
            
            <div className="rounded-lg bg-white border border-gray-400 w-full md:w-2/7 lg:w-2/7  mt-2 md:px-4 md:mr-2 p-4 ">
              <div className="">

                <div>
                                {newsData.map((requestData, index) => (
                                    <div key={index} 
                                    className='flex justify-between rounded-lg my-2 py-1 cursor-pointer' style={{ }}
                                    onClick={(e) => setSelectedTab(index + 1)}
                                    >
                                    <div className='flex'>
                                    
                                    <div className='flex items-center justify-center text-gray-600 mr-2 rounded-full bg-theme border-2 border-white' style={{ width: '40px', height: '40px', }}
                                      >{requestData.id}</div>

                                      <div className='flex flex-col'>
                                              <p className='text-gray-600 font-semibold' style={{fontSize: '14px', }}>{requestData.title}</p>
                                              <p className='text-gray-600' style={{fontSize: '10px'}}>{requestData.description}</p>                                              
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

              
              <>
              {
                selectedTab === 1 && //Business details
            <div className="rounded-lg border border-gray-400 w-full md:w-5/7 lg:w-5/7  mt-2 md:px-4 md:ml-2 p-4 bg-white">
                <div className="flex flex-col">
                <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col items-center  rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Create New Business</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Grow Your Business or Brand on Price Check 24, Register your business to connect with potential customers and job seekers.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Name of Business:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Name of Business' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Select Category:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Category' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Sub Category:</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Sub Category'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Business Type:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Business Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Description / About the business:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Description / About the business' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                    </div>

                                    <div className='flex justify-between'>
                                      <a
                                        // href="/login"
                                        className=" bg-whitew text-darkTheme border border-darkTheme px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Save Draft
                                      </a>

                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        onClick={() => setSelectedTab(2)}
                                      >
                                        Next Step
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
              </div>
</div>
              }
              {
              selectedTab === 2 && //Business Information
            <div className="rounded-lg border border-gray-400 w-full md:w-5/7 lg:w-5/7  mt-2 md:px-4 md:ml-2 p-4 bg-white">
                <div className="flex flex-col">
                <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col items-center  rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business Information</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Add your business contact details and information.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">State:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='State' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">City:</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='City'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>


                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Email:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Email' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Phone Number:</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Phone Number'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Business Website (Optional):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Business Website (Optional)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Business Owner:</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Business Owner'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>




                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Full Business Address:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Full Business Address' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Description / About the business:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Description / About the business' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                    </div>

                                    <div className='flex justify-between'>
                                      <a
                                        // href="/login"
                                        className=" bg-whitew text-darkTheme border border-darkTheme px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Save Draft
                                      </a>

                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        onClick={() => setSelectedTab(3)}
                                      >
                                        Next Step
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
              </div>
</div>
              }
              {
              selectedTab === 3 && //Business KYC (Optional)
            <div className="rounded-lg border border-gray-400 w-full md:w-5/7 lg:w-5/7  mt-2 md:px-4 md:ml-2 p-4 bg-white">
                <div className="flex flex-col">
                <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col items-center  rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Get Verified for More Credibility!</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Note to required KYC doc should be added.
Add a picture of any of the following docs ( CAC, Letterhead, business receipt, Business card, office premise that portrays business name) to confirm your business.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">RC Number (Optional):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='RC Number (Optional)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Select Verification Type:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Verification Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                    </div>


                                    <div className='flex justify-between'>
                                      <a
                                        // href="/login"
                                        className=" bg-whitew text-darkTheme border border-darkTheme px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Back
                                      </a>

                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        onClick={() => setSelectedTab(4)}
                                      >
                                        Continue
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
              </div>
</div>
              }
              {
              selectedTab === 4 && //Review Business
            <div className="flex flex-col w-full md:w-5/7 lg:w-5/7  mt-2 ">
                <div className="rounded-lg border border-gray-400 md:px-4 md:ml-2  bg-white p-4">
                <div className="flex justify-between my-2 pb-2 px-2" style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Review Details</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">
Kindly review details of your business carefully before submission.</p>
          </div>
                                
                            </div>

                <div className="flex justify-between my-2 pb-2 px-2" style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business details</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">
Your business details.</p>
          </div>
                                
                            </div>


                <div className="flex justify-between my-2 pb-2 px-2" style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business details</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">
Deken Global Ventures.</p>
          </div>
                                
                            </div>


                <div className="flex justify-between my-2 pb-2 px-2" style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business Description</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">
This is a business that helps people to look younger, better and good looking.</p>
          </div>
                                
                            </div>




              </div>



              <div className="rounded-lg border border-gray-400 md:px-4 md:ml-2 mt-2 bg-white p-4">
                



                  <div className="flex justify-between px-2 my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business Information</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">
Grow Your Business or Brand on Price Check 24, Register your business to connect with potential customers and job seekers.</p>
          </div>
                                
                            </div>
                      
                      <div className="p-0 px-2 grid gap-8 grid-cols-1 md:grid-cols-3 ">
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



                            <div className="rounded-lg border border-gray-400 md:px-4 md:ml-2 mt-2 bg-white p-4">
                



                  <div className="flex justify-between my-2 px-2 pb-2 " style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Business KYC</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Confirmation of business existence and Ownership.</p>
             
          </div>


          
                                
                            </div>



                             <div className='flex justify-between'>
                                      <a
                                        // href="/login"
                                        className=" bg-white text-darkTheme border border-darkTheme px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Back
                                      </a>

                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        onClick={() => {

                                          openNotificationModal(true, 'Submitted Successful!', 'Congratulations! Your business is now listed on Price Check 24. You can now add products, services, and job vacancies. Note: Your business KYC document is being reviewed for verification.');

                                        }}
                                      >
                                        Submit
                                      </a>

                                    </div>
                      
                      

              </div>
</div>
              }
            </>  


                            
                        
                                    
            




</div>
</div>



          

        </div>
      </div>


                  <BusinessNotificationModal
                          isOpen={isNotificationModalOpen}
                          onRequestClose={
                            () => {
                              closeNotificationModal();
                              // gotoPage("donate");
                            }}
                          notificationType={notificationType}
                          notificationTitle={notificationTitle}
                          notificationMessage={notificationMessage}
                          // gotoPage={gotoPage}
                        />
    </div>
  )
}

export default CreateNewUserBusiness