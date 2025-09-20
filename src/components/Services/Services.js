import React from 'react';
import './Services.css';
import {BiCheck} from 'react-icons/bi';


const Services = () => {
  return (
    <section id='services'>
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="container services__container">
        <article className="service">
          <div className="service__head">
            <h3>Frontend Development</h3>
          </div>

          <ul className="service__list">
            <li>
              <BiCheck className='service__list-icon'/>
              <p>UI Development – Building modern, responsive user interfaces with HTML5, CSS3, and JavaScript (ES6+).</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Styling & Design Systems – Implementing clean, maintainable styles using CSS, Tailwind CSS, and component libraries like Material UI, DaisyUI, Ant Design, Chakra UI.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>JavaScript Frameworks – Developing dynamic single-page applications (SPAs) with React.js, including hooks, context API, and state management.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>API Integration – Consuming and integrating REST APIs (fetch/axios) for seamless communication between frontend and backend.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Routing & Navigation – Implementing smooth page navigation using React Router.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Responsive Design – Ensuring layouts adapt across devices using Flexbox, Grid, and responsive design principles.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Cross-Browser Compatibility – Testing and optimizing web pages for consistent performance across major browsers.</p>
            </li>

          </ul>
        </article>

        {/* ================ END OF Frontend Development ================ */}


        <article className="service">
          <div className="service__head">
            <h3>Backend Development</h3>
          </div>

          <ul className="service__list">
            <li>
              <BiCheck className='service__list-icon'/>
              <p>Server-Side Development – Building scalable backend applications with Node.js and Express.js.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>API Development – Designing and implementing RESTful APIs for smooth client-server communication.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Database Management – Handling data storage, retrieval, and modeling with MongoDB & Mongoose ODM.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Authentication & Authorization – Securing applications using JWT (JSON Web Tokens), role-based access, and session handling.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Middleware Implementation – Writing custom middleware for request validation, logging, error handling, and authentication.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>File Uploads & Storage – Managing file uploads with Multer and integrating cloud/local storage solutions.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Error Handling & Logging – Implementing centralized error handling, logs, and proper response patterns.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Performance Optimization – Optimizing API queries, pagination, indexing, and server performance.</p>
            </li>

          </ul>
        </article>

        {/* ================ END OF Backend Development ================ */}


        <article className="service">
          <div className="service__head">
            <h3>UI/UX Design</h3>
          </div>

          <ul className="service__list">
            <li>
              <BiCheck className='service__list-icon'/>
              <p>Familiarity with design software such as Adobe XD, Figma</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Understanding of user-centered design principles and user experience (UX) design</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Understanding of responsive design principles within good design scence</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Knowledge of typography, color theory, and layout principles</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Experience with user research and testing methodologies</p>
            </li>

            <li>
              <BiCheck className='service__list-icon'/>
              <p>Strong attention to detail and ability to iterate on designs based on feedback.</p>
            </li>


          </ul>
        </article>

        {/* ================ END OF UI/UX DESIGN ================ */}


      </div>
    </section>
  );
};

export default Services;