import React from 'react';
import './Portfolio.css';
import rokon from '../../assets/images/2125.jpg';
import { Link } from 'react-router-dom';




const projects = [

  {
    "id": 1,
    "title": "Front-End Development",
    "img": rokon,
    "description": "Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.",
  },
  {
    "id": 2,
    "title": "Back-End Development",
    "img": rokon,
    "description": "Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.",

  },
  {
    "id": 3,
    "title": "Database Management",
    "img": rokon,
    "description": "Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.Front-End Development is building the visual and interactive parts of websites using HTML, CSS, and JavaScript.",
  }


]


const Portfolio = () => {


  return (
    <section id='portfolio'>
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>


      <div className="mt-10 container portfolio-container" >
        {projects.map((project, index) =>
          index % 2 === 0 ? (
            <div
              key={project.id}
              className="mb-10 p-6 bg-[#222222] rounded-xl text-white grid grid-cols-1 md:grid-cols-2 gap-6 card-container"
            >
              <div className="portfolio-card relative">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-auto object-cover rounded-lg"
                />
                <Link
                  to={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="overlay flex items-center justify-center">
                    <div className="text">View Project</div>
                  </div>
                </Link>
              </div>

              <div>
                <h2 className="text-2xl font-semibold pb-1 w-fit mb-4 mt-4">
                  {project.title}
                </h2>
                <p className="mb-4">{project.description}</p>

                <div>
                  <div className='cta'>
                    <a href='' target='_blank' className='btn' >Live Demo</a>
                    <a href="#contact" className='btn btn-primary'>Source Code</a>
                  </div>
                </div>
              </div>
            </div>

          ) : (
            <div
              key={project.id}
              className="mb-10 p-6 bg-[#222222] rounded-xl text-white grid md:grid-cols-2 sm:grid-cols-1 gap-6 card-container"
            >
              <div>
                <h2 className="text-2xl font-semibold pb-1 w-fit mb-4 mt-4">
                  {project.title}
                </h2>
                <p className="mb-4">{project.description}</p>
                <div>
                  <div className='cta'>
                    <a href='' target='_blank' className='btn' >Live Demo</a>
                    <a href="#contact" className='btn btn-primary'>Source Code</a>
                  </div>
                </div>
              </div>
              <div className="portfolio-card relative">
                <img src={project.img} alt={project.title} />
                <Link
                  to={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="overlay flex items-center justify-center">
                    <div className="text">View Project</div>
                  </div>
                </Link>
              </div>
            </div>
          )
        )}
      </div>

      {/* <div className="container portfolio__container">

        {
          data.map(({id, image, title, github_client, github_server, demo}) => {
            return(
              
              <article key={id} className="portfolio__item">
              <div className="portfolio__item-image" style={{backgroundImage: `url(${image})`}}>
              </div>
              <h3>{title}</h3>
             <div className="portfolio__item-cta">
             <a href={github_client} className='btn' target='_blank'>Client</a>
              <a href= {demo} className='btn btn-primary' target='_blank'>Live Demo</a>
              <a href={github_server} className='btn' target='_blank'>Server</a>
             </div>
            </article>
            )
          })
        }

      </div> */}
    </section>
  );
};

export default Portfolio;