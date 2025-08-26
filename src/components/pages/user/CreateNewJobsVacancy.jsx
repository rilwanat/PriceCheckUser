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

import JobsVacancyNotificationModal from '../../modals/JobsVacancyNotificationModal.jsx';

const CreateNewJobsVacancy = () => {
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
            title: "Hire the Best Talent!",
            description: "Fill out the details to post a job vacancies.",
            link: "#"
          },
          {
            id: 2,
            image: [image2],
            title: "Hire the Best Talent!",
            description: "Create New Product or Service.",
            link: "#"
          },
          {
            id: 3,
            image: [image3],
            title: "Job Information",
            description: "Add Photos to your Media.",
            link: "#"
          },
          {
            id: 4,
            image: [image1],
            title: "Review Details",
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
            <h3 className="text-lg font-bold text-pcText mt-0">Hire the Best Talent for Your Business!</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Post a job listing to connect with skilled professionals. You will be required to associate your job post to a business you own.</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Job Title:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Job Title' 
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
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Job Category:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Job Category' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Job Mode:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Job Mode' 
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
                                            block w-full p-2.5" placeholder='Contact Phone Number' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Contact Email Address:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Contact Email Address' 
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
              selectedTab === 2 && //Business Information
            <div className="rounded-lg border border-gray-400 w-full md:w-5/7 lg:w-5/7  mt-2 md:px-4 md:ml-2 p-4 bg-white">
                <div className="flex flex-col">
                <div className="flex justify-between my-2 pb-2 " style={{ }}>
                                <div className='flex flex-col items-center  rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0">Hire the Best Talent for Your Business!</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Post a job listing to connect with skilled professionals. You will be required to associate your job post to a business you own.</p>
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
            <h3 className="text-lg font-bold text-pcText mt-0">Job Information</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2 text-center">Add more information to connect with skilled professionals</p>
          </div>
                                
                            </div>



                                <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Job Description:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Job Description' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        
                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Salary Range (Optional):</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Salary Range (Optional)' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Employment Type:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Employment Type' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                    </div>

                                    <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/1 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Application Deadline:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Application Deadline' 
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
            <h3 className="text-lg font-bold text-pcText mt-0">Job Details</h3>
             {/* <p className="text-sm text-gray-600 mb-1 line-clamp-2">
Your business details.</p> */}
          </div>
                                
                            </div>


                <div className="flex justify-between my-2 pb-2 px-2" style={{ }}>
                                <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'Title / Name'}</p>
                          <p className="mb-2 text-darkTheme text-sm font-bold ">{'Deken Global Ventures'}</p>

                          </div> 
                                
                            </div>



                            <div className="p-0 px-2 grid gap-8 grid-cols-1 md:grid-cols-4 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">{'Job Category'}</p>
                          <p className="mb-2 text-darkTheme text-sm font-bold ">{'Engineering'}</p>

                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">{'Job Type'}</p>
                        <p className="mb-2 text-darkTheme text-sm font-bold ">{'Full Time '}</p>

                        </div>
                        
                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">{'Mode'}</p>
                        <p className="mb-2 text-darkTheme w-fit font-bold text-sm">{'Remote'}</p>

                        </div>

                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">{'Associated Business'}</p>
                        <p className="mb-2 text-darkTheme w-fit font-bold text-sm">{'Deken Global Ventures'}</p>

                        </div>
                                            
                      </div>




              </div>



                            <div className="rounded-lg border border-gray-400 md:px-4 md:ml-2 mt-2 bg-white p-4">
                



                  <div className="flex justify-between my-2 px-2 pb-2 " style={{ }}>
                                <div className='flex flex-col   rounded-lg w-full'>
            <h3 className="text-lg font-bold text-pcText mt-0 mb-4">Vacancy Information</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Job Description/Details</p>
                        <p className="mb-2 text-darkTheme w-fit text-sm">We are looking for an experienced 
                          Full Stack Developer to join our remote team. The ideal candidate should have 
                          4+ years of experience in backend development using PHP (Laravel) and Node.js (Express), 
                          along with solid knowledge of PHPUnit testing and package development. 
                          On the frontend, the candidate should be skilled in React (Next.js) and Vue (Nuxt.js) 
                          to translate Figma and Adobe XD designs into web applications. Additionally, expertise in 
                          cloud storage solutions, fintech/e-payment systems, and DevOps is required.</p>
             
          </div>
          


          
                                
                            </div>

                            <div className="p-0 px-2 grid gap-8 grid-cols-1 md:grid-cols-3 ">
                        <div className='mb-1  w-fit '>
                          <p className=" text-gray-600 text-sm">Job Type</p>
                          <p className="mb-2 text-darkTheme font-bold text-sm">Full Time</p>

                          </div> 
                          
                          <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 text-sm">Pay</p>
                        <p className="mb-2 text-darkTheme font-bold text-sm">₦250,000.00 per month</p>

                        </div>
                        
                        <div className='mb-1  w-fit '>
                        <p className=" text-gray-600 w-fit text-sm">Application Deadline</p>
                        <p className="mb-2 text-darkTheme font-bold w-fit text-sm">27/02/2025</p>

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

                                          openNotificationModal(true, 'Submitted Successful!', 'Congratulations!');

                                        }}
                                      >
                                        Publish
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


                  <JobsVacancyNotificationModal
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

export default CreateNewJobsVacancy