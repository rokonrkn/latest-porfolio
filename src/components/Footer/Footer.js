import React from 'react';
import './Footer.css';
import {FaFacebookF, FaLinkedinIn, FaGithub} from 'react-icons/fa';
import {IoLogoTwitter} from 'react-icons/io';


const Footer = () => {
  return (
   <div className='footer'>
     <div className="footer__socials">
      <a href="https://www.facebook.com/rk.rokonujjaman.3"><FaFacebookF/></a>
      <a href="https://github.com/rokonrkn"><FaGithub/></a>
      <a href="https://x.com/home"><IoLogoTwitter/></a>
      <a href="https://www.linkedin.com/in/md-rokonujjaman-4960092b9/"><FaLinkedinIn/></a>
     </div>

      <div className='footer__copyright'>
      <small>&copy; 2022. All rights reserved.</small>
    </div>
   </div>
  );
};

export default Footer;