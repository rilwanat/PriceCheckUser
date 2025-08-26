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

import ProductNotificationModal from '../../modals/ProductNotificationModal.jsx';

const CreateNewUserProductsServices = () => {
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
            title: "Create New Product or Service",
            description: "Fill out the details to register your product or service.",
            link: "#"
          },
          {
            id: 2,
            image: [image2],
            title: "Create New Product or Service",
            description: "Create New Product or Service.",
            link: "#"
          },
          {
            id: 3,
            image: [image3],
            title: "Add Photos to your Media",
            description: "Add Photos to your Media.",
            link: "#"
          },
          {
            id: 4,
            image: [image1],
            title: "Update your Product/Service",
            description: "Update your Product/Service Details.",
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
            <h3 className="text-lg font-bold text-pcText mt-0">Create New Product or Service</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Start creating a New Service on Price Check 24, You will be required to associate your product or services to a business you own.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Name of Product/Service:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Name of Product/Service' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        

                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Associate to Business (Select from your registered business to associate this service with):</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Associate to Business (Select from your registered business to associate this service with)'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Business Location:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Business Location' 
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
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Sub-category:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Sub-category' 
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
            <h3 className="text-lg font-bold text-pcText mt-0">Create New Product or Service</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Start creating a New Service on Price Check 24, You will be required to associate your product or services to a business you own.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Select Type:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        
                                    </div>


                                    <div className="flex flex-wrap ">
                                      <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Name of Product/Service:</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Name of Product/Service'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>

                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Associate to Business (Select from your registered business to associate this service with):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Associate to Business (Select from your registered business to associate this service with)' 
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
            <h3 className="text-lg font-bold text-pcText mt-0">Add Photos to your Media</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Upload images of your business, product or services to to show customers what you do.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Upload Images here:</label>
                                            {/* <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='RC Number (Optional)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            /> */}
                                        </div>

                                        

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Choose one to select as featured image:</label>
                                            {/* <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Choose one to select as featured image' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            /> */}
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
              selectedTab === 4 && //Review Business
            <div className="rounded-lg border border-gray-400 w-full md:w-5/7 lg:w-5/7  mt-2 md:px-4 md:ml-2 p-4 bg-white">
                <div className="flex flex-col">
                <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col items-center  rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Update your Product/Service Details</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">List your services to reach potential clients.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Price (Naira):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Pricing Type:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Contact Phone Number:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Contact Email:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Make:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Model:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Year of manufacture:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Trim:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>
                                    
                                    
                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Colour:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Interior Colour:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Condition:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Transmission:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Key Features:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">VIN Chassis Number:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>
                                    
                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Key Features:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        {/* <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">VIN Chassis Number:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div> */}
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Exchange Possible:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Body:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>


                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Fuel:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Drivetrain:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Seats:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Number of Cylinders:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>
                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Engine Size:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Price (Naira)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Horse Power (HP):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Select Type' 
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
                                        onClick={() => {

                                          openNotificationModal(true, 'Submitted Successful!', 'Congratulations! Your business is now listed on Price Check 24. You can now add products, services, and job vacancies. Note: Your business KYC document is being reviewed for verification.');

                                        }}
                                      >
                                        Publish Now
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
              </div>
</div>
              }
            </>  


                            
                        
                                    
            




</div>
</div>



          

        </div>
      </div>


                  <ProductNotificationModal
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

export default CreateNewUserProductsServices