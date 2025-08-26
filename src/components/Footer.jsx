import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarked } from "react-icons/fa";
import Logo from "../assets/images/svg/logo-white.svg"; 
import Appstore from "../assets/images/svg/appstore.svg"; 
import Playstore from "../assets/images/svg/playstore.svg"; 
import Twitter from "../assets/images/svg/twitter.svg"; 
import Instagram from "../assets/images/svg/instagram.svg"; 
import Linkedin from "../assets/images/svg/linked-in.svg"; 

const Footer = () => {
  return (
    <footer className=" mx-auto  text-theme px-4 sm:px-16 md:px-32">
      <div className="bg-pcText rounded-xl px-4 sm:px-24 mb-4">
      <div className=" grid grid-cols-1 md:grid-cols-2 pt-16">
        
        {/* First Section: Logo, Text */}
        <div className="">
          <img src={Logo} alt="PriceCheck24 Logo" className="h-8 w-auto mb-4" />
          <p className="text-textGreen text-sm md:w-2/4">
          Your one stop website to check prices for all products and services that you need.
          </p>

            {/* App stores downloads */}          
              <div className="mt-6 flex gap-4">
                <a href="/">
                    <img
                    className="h-8 w-auto"
                    src={Appstore}
                    alt="Appstore Download"
                    />
                </a>

                <a href="/">
                    <img
                    className="h-8 w-auto"
                    src={Playstore}
                    alt="Playstore download"
                    />
                </a>
              </div>

            {/* Social media */}               
              <div className="mt-4 mb-8 flex gap-4">
                <a href="/">
                    <img
                    className="h-5 w-auto"
                    src={Twitter}
                    alt="Twitter"
                    />
                </a>
                <a href="/">
                    <img
                    className="h-5 w-auto"
                    src={Instagram}
                    alt="Instagram"
                    />
                </a>
                <a href="/">
                    <img
                    className="h-5 w-auto"
                    src={Linkedin}
                    alt="Linkedin"
                    />
                </a>
              </div>
        </div>

        {/* Second Section: Links */}
        <div className="grid grid-cols-3 ">
          {/* Subsection 1 */}
          <div>
            <h4 className="text-md font-semibold mb-4">COMPANY</h4>
            <ul className="text-textGreen text-sm">
              <li className="mt-4"><a href="/about-us" className=" transition">About</a></li>
              <li className="mt-4"><a href="/blog" className=" transition">Blog</a></li>
              <li className="mt-4"><a href="/careers" className=" transition">Careers</a></li>
              <li className="mt-4"><a href="/partnerships" className=" transition">Partnerships</a></li>
              <li className="mt-4"><a href="/community" className=" transition">Community</a></li>
              <li className="mt-4"><a href="/assets" className=" transition">Assets</a></li>
            </ul>
          </div>

          {/* Subsection 2 */}
          <div>
            <h4 className="text-md font-semibold mb-4">RESOURCES</h4>
            <ul className="text-textGreen text-sm">
              <li className="mt-4"><a href="/create-a-business" className=" transition">Create a Business</a></li>
              <li className="mt-4"><a href="/list-product/services" className=" transition">List Product/Services</a></li>
              <li className="mt-4"><a href="/job-vacancy" className=" transition">Job Vacancy</a></li>
              <li className="mt-4"><a href="/manufacturing" className=" transition">Manufacturing</a></li>
              <li className="mt-4"><a href="/request-job" className=" transition">Request Job</a></li>
            </ul>
          </div>

          {/* Subsection 3 */}
        <div>
          <h4 className="text-md font-semibold mb-4">SUPPORT</h4>
          <ul className="text-textGreen text-sm">
              <li className="mt-4"><a href="/help-centre" className=" transition">Help Centre</a></li>
              <li className="mt-4"><a href="/faq" className=" transition">FAQ</a></li>
              <li className="mt-4"><a href="/contact" className=" transition">Contact</a></li>
              <li className="mt-4"><a href="/press" className=" transition">Press</a></li>
            </ul>
        </div>
        </div>

      </div>

      {/* Address & Copyright */}
      <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 items-end pt-8 pb-16">
          <div className="text-white text-sm mt-4 pt-4 ">
            <p className="mt-2">(+234) 80-123-45678</p>
            <p className="mt-2">info@pricecheck24.com</p>
            <p className="mt-2">31 Pope John Paul II Street, Maitama, Abuja, Nigeria.</p>
          </div>
          <div className="text-textGreen text-sm pt-8 md:justify-self-end">
            © {new Date().getFullYear()} PriceCheck24. All rights reserved. 
          </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
