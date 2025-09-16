import React from 'react';
import logo from '../assets/logo.svg';

const Footer = () => (
  <div className="text-center py-5 bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
    <img src={logo} alt="Logo" className="w-24 h-4 mx-auto mb-2" />
    <h6 className=" font-bold">sparking the creator economy</h6>
  </div>
);

export default Footer;