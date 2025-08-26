import home from '../../assets/images/icons/nav/home.png';
import business from '../../assets/images/icons/nav/business.png';
import pns from '../../assets/images/icons/nav/pns.png';
import vacancies from '../../assets/images/icons/nav/vacancies.png';
import cv from '../../assets/images/icons/nav/cv.png';
import job from '../../assets/images/icons/nav/job.png';
import campaigns from '../../assets/images/icons/nav/campaigns.png';
import setting from '../../assets/images/icons/nav/setting.png';



export const navData = [

    {
        id: 1,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={home} 
        alt=""  />,
        text: "Dashboard",
        link: "user-dashboard"
    },
    {
        id: 2,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={business} 
        alt=""  />,
        text: "My Business",
        link: "user-business"
    },
    {
        id: 3,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={pns} 
        alt=""  />, 
        text: "Products & Services",
        link: "user-products-services"
    },
    {
        id: 4,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={vacancies} 
        alt=""  />,
        text: "Jobs & Vacancies",
        link: "user-jobs-vacancy"
    },
    {
        id: 5,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={cv} 
        alt=""  />, 
        text: "My CV",
        link: "user-cv"
    },
    {
        id: 6,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={job} 
        alt=""  />, 
        text: "Job Requests",
        link: "user-job-requests"
    },
    {
        id: 7,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={campaigns} 
        alt=""  />, 
        text: "Campaigns",
        link: "user-campaigns"
    },
    {
        id: 8,
        icon: <img className="w-5 h-5 object-scale-down " 
        src={setting} 
        alt=""  />, 
        text: "Profile Settings",
        link: "user-profile-settings"
    }
]