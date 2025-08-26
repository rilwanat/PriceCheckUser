import React from 'react'
import { ArrowRight } from "lucide-react";
import Calling from "../../assets/images/svg/calling-icon.svg"; 
import Office from "../../assets/images/svg/office-icon.svg"; 
import image1 from "../../assets/images/business-presentation.png";
import image2 from "../../assets/images/woman-phone.png";
import image3 from "../../assets/images/confident-woman.png";


import Navbar from '../Navbar.jsx';
import Footer from '../Footer.jsx';

const ContactPage = () => {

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
    <div>
    <Navbar/> 

        {/* Contact Section */}
        <div className="bg-lighterGreen  py-16 ">
            {/* Header Section */}
            <div className="text-center mb-12 px-4">
            <h1 className="text-3xl md:text-5xl font-bold text-pcText mb-2">We're Here to Help!</h1>
            <p className="text-gray-600 md:text-xl">
                Have questions? Need support? Reach out to us.
            </p>
            </div>


            {/* Cards Section */}
            <div className=" mx-auto px-4 sm:px-16 md:px-32 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Card 1: Email */}
                <div className="bg-white p-8 sm:p-16 rounded-2xl shadow-md flex flex-col items-start text-darkTheme">
                <img src={Calling} alt="calling icon" className="h-17 w-auto mb-4" />
                <h2 className="text-pcText text-xl font-semibold mb-2">Get in Touch</h2>
                <p className="text-sm text-gray-600">
                    Our knowledgeable and friendly associates are eager to assist you with any inquiries or concerns you may have. Don&apos;t hesitate to contact us through the following channels:
                </p>
                <p className="text-sm text-gray-600 mt-4">
                    Phone: (+234) 80-123-45678
                </p>
                <p className="text-sm text-gray-600">
                    Email: info@pricecheck24.com
                </p>
                </div>

                {/* Card 2: Phone */}
                <div className="bg-white p-8 sm:p-16 rounded-2xl shadow-md flex flex-col items-start text-darkTheme">
                <img src={Office} alt="calling icon" className="h-17 w-auto mb-4" />
                <h2 className="text-pcText text-xl font-semibold mb-2">Visit Our Office</h2>
                <p className="text-sm text-gray-600">
                    Office Address: 31 Pope John Paul II Street, Maitama, Abuja, Nigeria.
                </p>
                <p className="text-sm text-gray-600 mt-4">
                    Office hours: Monday - Friday [9:00 AM - 5:00 PM]
                </p>
                </div>
                </div>
        </div>

        {/* News and updates Section */}
        <div className="bg-white py-16">
            <div className="mx-auto px-4 sm:px-32 ">
                <h2 className="text-3xl sm:text-5xl font-semibold text-pcText mb-10 text-center">
                News & Updates
                </h2>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {newsData.map((news) => (
                    <div key={news.id} className="flex flex-col bg-white shadow-md rounded-xl overflow-hidden">
                    <img src={news.image} alt={news.title} className="w-full h-48 object-cover rounded-t-xl" />
                    <div className="p-8 flex flex-col justify-between flex-grow">
                        <h3 className="text-lg font-bold text-pcText mb-2">{news.title}</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{news.description}</p>
                        <a href={news.link} className="text-darkTheme underline inline-flex items-center gap-1 hover:text-darkTheme transition mb-2">
                        Learn More <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                    </div>
                ))}
                </div>
            </div>
        </div>

        <Footer/> 
    </div>
  )
}

export default ContactPage