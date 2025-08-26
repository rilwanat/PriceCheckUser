import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';



import PriceCheck24Header from '../../navbar/PriceCheck24Header';
import PriceCheck24HeaderHead from '../../navbar/PriceCheck24HeaderHead';
import UserSideNavbar from '../../navbar/UserSideNavbar';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


const UserProfileSettingsPage = () => {
  const navigate = useNavigate();
  const currentPageName = "Profile Settings";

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


  const [activeTab, setActiveTab] = useState("profile");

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
            <h3 className="text-lg font-bold text-pcText mt-2">Settings</h3>
             <p className="text-sm text-gray-600 mb-1 line-clamp-2">Update your details, manage notifications, and track your activities</p>
          </div>

          <div className='p-4'>

          

<div className="flex space-x-6 mt-4 border-b border-gray-300">
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "profile" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "password" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("password")}
        >
          Password
        </button>
        <button
          className={`pb-2 text-sm font-medium cursor-pointer ${
            activeTab === "notification" ? "border-b-2 border-orange-400 text-pcText" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("notification")}
        >
          Notification
        </button>
      </div>


<div className='rounded-lg bg-lighterGreen p-4 mt-4'>
  

{activeTab === "profile" && (
  <div className="mt-0">
    <h4 className="text-md font-semibold text-pcText">Profile Settings</h4>
    <p className="text-sm text-gray-600 mt-1">These are your personal details, they are visible to the public.</p>

    <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Full Name:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Fullname' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Last Name:</label>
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
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Email:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Fullname' 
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
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">Country:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Fullname' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">State:</label>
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
                                            <label htmlFor="fullname" className="block text-sm font-medium text-pcText mb-2">City:</label>
                                            <input type="text" id="fullname" name="fullname"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Fullname' 
                                            // value={selectedUser.fullname} 
                                            // onChange={(e) => setProductData({ ...productData, productItemName: e.target.value })}
                                            />
                                        </div>

                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Address (Optional):</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Phone Number'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className='flex justify-end'>
                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Save Changes
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
  </div>
)}

{activeTab === "password" && (
  <div className="mt-0">
    <h4 className="text-md font-semibold text-pcText">Password Settings</h4>
    <p className="text-sm text-gray-600 mt-1">Enter your current password to make update.</p>

        <div className='flex w-full'>
                                    <div className="w-full" >
                                      

                                    <div className="flex flex-col flex-grow  rounded-lg mt-2 mb-12  " style={{ flexBasis: '50%' }}>                                 
                                 <div className='flex flex-col my-2 '>
                                  
                                  <div className="flex flex-wrap ">
                                        
                                        

                                        <div className="w-full md:w-1/2 px-2 mb-4">
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Current Password:</label>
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
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">New Password:</label>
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
                                            <label htmlFor="phone_number" className="block text-sm font-medium text-pcText mb-2">Confirm New Password</label>
                                            <input type="text" id="phone_number" name="phone_number"
                                            className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-gray-500 focus:border-gray-500 
                                            block w-full p-2.5" placeholder='Phone Number'   
                                            // value={selectedUser.phone_number}
                                            // onChange={(e) => setProductData({ ...productData, productSlug: e.target.value })}
                                            />
                                        </div>
                                    </div>


                                    <div className='flex justify-end'>
                                      <a
                                        // href="/login"
                                        className=" bg-darkTheme text-white px-8 py-2 rounded-lg w-[160px] mx-2  hover:bg-opacity-90 transition text-center  text-sm cursor-pointer "
                                        // onClick={() => setIsOpen(false)}
                                      >
                                        Save Changes
                                      </a>

                                    </div>


                                  </div>
                                  </div>
                                  </div>
                                  </div>
  </div>
)}

{activeTab === "notification" && (
  <div className="mt-0">
    <h4 className="text-md font-semibold text-pcText">Notification Settings</h4>
    <p className="text-sm text-gray-600 mt-1">Manage how and when you receive notifications.</p>
  </div>
)}
</div>


</div>




          

        </div>
      </div>



    </div>
  )
}

export default UserProfileSettingsPage