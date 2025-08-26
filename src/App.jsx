import { useEffect } from "react";
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';

import MainLayout from './components/layouts/MainLayout';
import HomePage from './components/pages/HomePage';
import NotFoundPage from './components/pages/NotFoundPage';
import ContactPage from "./components/pages/ContactPage";
import AllProductsAndServices from "./components/pages/AllProductsAndServices";
import BusinessPage from "./components/pages/BusinessPage";
import ProductPage from "./components/pages/ProductPage";

import SignUpPage from "./components/pages/onboarding/SignUpPage";
import LoginPage from "./components/pages/onboarding/LoginPage";
import ForgotPasswordPage from "./components/pages/onboarding/ForgotPasswordPage";
import ConfirmTokenPage from "./components/pages/onboarding/ConfirmTokenPage";
import ChangePasswodPage from "./components/pages/onboarding/ChangePasswodPage";

import DashboardPage from "./components/pages/user/DashboardPage";
import UserBusinessPage from "./components/pages/user/UserBusinessPage";
import UserProductsServicesPage from "./components/pages/user/UserProductsServicesPage";
import UserJobsVacancyPage from "./components/pages/user/UserJobsVacancyPage";
import UserCvPage from "./components/pages/user/UserCvPage";
import UserJobRequestsPage from "./components/pages/user/UserJobRequestsPage";
import UserCampaignsPage from "./components/pages/user/UserCampaignsPage";
import UserProfileSettingsPage from "./components/pages/user/UserProfileSettingsPage";


import CreateNewUserBusiness from "./components/pages/user/CreateNewUserBusiness";
import CreateNewUserProductsServices from "./components/pages/user/CreateNewUserProductsServices";
import CreateNewJobsVacancy from "./components/pages/user/CreateNewJobsVacancy";



const router = createBrowserRouter(
  createRoutesFromElements(

    <Route path='/' element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path='*' element={<NotFoundPage />} />
      <Route path='/contact' element={<ContactPage />} />
      <Route path='/all-products-and-services' element={<AllProductsAndServices />} />
      <Route path='/business-page' element={<BusinessPage />} />
      <Route path='/product-page' element={<ProductPage />} />
      
      
      <Route path='/sign-up' element={<SignUpPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/forgot-password' element={<ForgotPasswordPage />} />
      <Route path='/confirm-token' element={<ConfirmTokenPage />} />
      <Route path='/change-password' element={<ChangePasswodPage />} />


      <Route path='/user-dashboard' element={<DashboardPage />} />
      <Route path='/user-business' element={<UserBusinessPage />} />
      <Route path='/user-profile-settings' element={<UserProfileSettingsPage />} />
      <Route path='/user-products-services' element={<UserProductsServicesPage />} />
      <Route path='/user-jobs-vacancy' element={<UserJobsVacancyPage />} />
      <Route path='/user-cv' element={<UserCvPage />} />
      <Route path='/user-job-requests' element={<UserJobRequestsPage />} />
      <Route path='/user-campaigns' element={<UserCampaignsPage />} />

      <Route path='/user-business-create-new' element={<CreateNewUserBusiness />} />
      <Route path='/user-products-services-create-new' element={<CreateNewUserProductsServices />} />
      <Route path='/user-jobs-vacancy-create-new' element={<CreateNewJobsVacancy />} />

      
    </Route>
  
)
) 

const App = () => {
  
  useEffect(() => {
    
    // Disable Right Click
    const disableRightClick = (event) => event.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);
    // Disable Copy
    const disableCopy = (event) => event.preventDefault();
    document.addEventListener("copy", disableCopy);
    // Disable Paste
    const disablePaste = (event) => event.preventDefault();
    document.addEventListener("paste", disablePaste);


    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
      document.removeEventListener("copy", disableCopy);
      document.removeEventListener("paste", disablePaste);
    };
  }, []);

  return <RouterProvider router={router}/>
}

export default App