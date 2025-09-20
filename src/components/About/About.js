import React from 'react';
import './About.css';
import me from '../../assets/images/projects/Rokon.jpg'
import {SiJavascript} from 'react-icons/si';
import {FaCanadianMapleLeaf} from 'react-icons/fa';
import {BsGithub} from 'react-icons/bs';


const About = () => {
  return (
    <section id='about'>
      <h5>Get To Know</h5>
      <h2>About Me</h2>

      <div className='container about__container'>
        <div className="about__me">
          <div className="about__me-image">
            <img src={me} alt="AboutImage" />
          </div>
        </div>

      <div className="about__content">
        <div className="about__cards">
          <article className='about__card'>
            <SiJavascript className='about__icon'/>
            <h5>Frontend</h5>
            <small>25+ Projects</small>
          </article>

          <article className='about__card'>
            <FaCanadianMapleLeaf className='about__icon'/>
            <h5>Fullstack</h5>
            <small>07+ Projects</small>
          </article>

          <article className='about__card'>
            <BsGithub className='about__icon'/>
            <h5>Github</h5>
            <small>30+ Projects</small>
          </article>
        </div>

        <p>I’m a MERN Stack Developer with 1.5 years of hands-on experience, currently working at Nextgen Innovation Ltd. My expertise lies in building dynamic web applications using JavaScript, React, Node.js, Express, and MongoDB. Alongside development, I continuously explore new technologies, solve challenging problems, and push myself to grow both personally and professionally. I enjoy working in collaborative environments that encourage learning, creativity, and innovation, while striving to deliver impactful solutions as a determined professional.</p>
        <a href="#contact" className='btn btn-primary'>Let's Talk</a>

      </div>
      </div>
      
    </section>
  );
};


export default About;