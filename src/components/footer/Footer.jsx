import { Facebook, Linkedin, Twitter } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <div className='w-full h-40 bg-[#001931] text-center md:text-right'>
            <div className='md:flex justify-between w-[95%] pt-4 mx-auto'>
                <div className="logo-area md:flex items-center text-center">
                    <img src="heroAppLogo.png" alt="" />
                    <Link><p className='text-white text-1xl'>HERO.IO</p></Link>
                </div>
                <div className="social-title">
                    <p className='text-white text-2xl'>Social Links</p>
                </div>
            </div>
            <div className="social-icons flex justify-center md:justify-end text-white gap-3 mr-5 w-[95%] mx-auto text-2xl border-b pb-4 pr-3 border-gray-600">
                <Twitter></Twitter>
                <Linkedin></Linkedin>
                <Facebook></Facebook>
            </div>
            <p className="text-center text-white mt-3">
                Copyright &copy; 2025 - All right reserved
            </p>
        </div>
    );
};

export default Footer;