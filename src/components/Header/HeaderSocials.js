import React from 'react';
import {BsLinkedin} from 'react-icons/bs';
import {FaGithub, FaFacebook, FaTwitter} from 'react-icons/fa';

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
      <a href="https://www.linkedin.com/in/md-rokonujjaman-4960092b9/" target='_blank'><BsLinkedin/></a>
      <a href="https://github.com/rokonrkn" target='_blank'><FaGithub/></a>
      <a href="https://www.facebook.com/rk.rokonujjaman.3" target='_blank'><FaFacebook/></a>
      <a href="https://x.com/home" target='_blank'><FaTwitter/></a>
    </div>
  );
};

export default HeaderSocials;