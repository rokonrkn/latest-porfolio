import React from 'react';
import CTA from './CTA';
import './Header.css';
import ME from '../../assets/images/projects/rokon.png'
import HeaderSocials from './HeaderSocials';
import Typewriter from 'typewriter-effect';


const Header = () => {
  return (
    <header>
      <div className="container header__container">
        <h5 className='upper__text'>Greetings,  I'm</h5>
        <h1 className=''>MD. ROKONUJJAMAN</h1>
        <Typewriter
        options={{
        strings: ['Frontend Developer', 'Backend Developer', 'MERN stack Developer', 'React Developer'],
        autoStart: true,
        loop: true,}}
      />
        <CTA/>
        <HeaderSocials/>
        <div className="me">
          <img src={ME} alt="me" />
        </div>
        <a href="#contact" className='scroll__down'>Scroll Down</a>
      </div>
    </header>
  );
};

export default Header;