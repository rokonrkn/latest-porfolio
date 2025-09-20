import React from 'react';
import './Experience.css';
import { useEffect, useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import html from '../../assets/skills/html.png'
import css from '../../assets/skills/css.png'
import tailwind from '../../assets/skills/tailwind.png'
import boot from '../../assets/skills/bootstrap.png'
import js from '../../assets/skills/js.png'
import react from '../../assets/skills/react.png'
import node from '../../assets/skills/node.png'
import express from '../../assets/skills/express.png'
import git from '../../assets/skills/git.png'
import github from '../../assets/skills/git.png'
import figma from '../../assets/skills/figma.png'
import firebase from '../../assets/skills/firebase.png'
import postman from '../../assets/skills/postman.png'
import vs from '../../assets/skills/vs.png'
import mongodb from '../../assets/skills/mongodb.png'


const Experience = () => {

  const skills = [
    {
      "id": 1,
      "title": "HTML",
      "icon": html,
      "catagory": "frontend"
    },
    {
      "id": 2,
      "title": "CSS",
      "icon": css,
      "catagory": "frontend"

    },
    {
      "id": 3,
      "title": "Tailwind CSS",
      "icon": tailwind,
      "catagory": "frontend"
    },
    {
      "id": 4,
      "title": "Bootstrap",
      "icon": boot,
      "catagory": "frontend"
    },
    {
      "id": 5,
      "title": "JavaScript",
      "icon":js,
      "catagory": "frontend"
    },
    {
      "id": 6,
      "title": "React",
      "icon": react,
      "catagory": "frontend"
    },
    {
      "id": 7,
      "title": "Node.js",
      "icon": node,
      "catagory": "backend"
    },
    {
      "id": 8,
      "title": "Express.js",
      "icon": express,
      "catagory": "backend"
    },
    {
      "id": 9,
      "title": "MongoDB",
      "icon": mongodb,
      "catagory": "backend"
    },
    {
      "id": 11,
      "title": "Git",
      "icon": git,
      "catagory": "tools"

    },
    {
      "id": 12,
      "title": "GitHub",
      "icon": git,
      "catagory": "tools"
    },
    {
      "id": 13,
      "title": "VS Code",
      "icon": vs,
      "catagory": "tools"
    },
    {
      "id": 14,
      "title": "Figma",
      "icon": figma,
      "catagory": "tools"
    },
    {
      "id": 15,
      "title": "Firebase",
      "icon": firebase,
      "catagory": "tools"
    }
  ]



  const tabsItem = ["Front-End", "Back-End", "Tools & Others"];

  const frontEndSkills = skills.filter(s => s.catagory === 'frontend');
  console.log(frontEndSkills)
  const backEndSkills = skills.filter(s => s.catagory === 'backend');
  const toolsSkills = skills.filter(s => s.catagory === 'tools');

  return (
    <section id='experience'>
      <h5>What Skills I Have</h5>
      <h2>My Experience</h2>

      <div className="skills-container">
        <Tabs>
          <TabList>
            {tabsItem.map((item, index) => (
              <Tab key={index}>{item}</Tab>
            ))}
          </TabList>

          {/* Front-End */}
          <TabPanel>
            <div className="skills-grid">
              {frontEndSkills.length > 0 ? (
                frontEndSkills.map(skill => (
                  <div className="skill-card" key={skill.id}>
                    <img src={skill.icon} alt={skill.title} />
                    <p>{skill.title}</p>
                  </div>
                ))
              ) : (
                <p>No front-end skills found</p>
              )}
            </div>
          </TabPanel>

          {/* Back-End */}
          <TabPanel>
            <div className="skills-grid">
              {backEndSkills.length > 0 ? (
                backEndSkills.map(skill => (
                  <div className="skill-card" key={skill.id}>
                    <img src={skill.icon} alt={skill.title} />
                    <p>{skill.title}</p>
                  </div>
                ))
              ) : (
                <p>No back-end skills found</p>
              )}
            </div>
          </TabPanel>

          {/* Tools */}
          <TabPanel>
            <div className="skills-grid">
              {toolsSkills.length > 0 ? (
                toolsSkills.map(skill => (
                  <div className="skill-card" key={skill.id}>
                    <img src={skill.icon} alt={skill.title} />
                    <p>{skill.title}</p>
                  </div>
                ))
              ) : (
                <p>No tools & others found</p>
              )}
            </div>
          </TabPanel>
        </Tabs>
      </div>


      {/* <div className="container experience__container">
        <div className="experience__frontend">
        <h3>Frontend Development</h3>
        <div className="experience__content">
          <article className='experience__details'>
            <FaHtml5 className='experience__details-icon'/>
           <div>
           <h4>HTML 5</h4>
            <small className='text-light'>Experienced</small>
           </div>
          </article>
          <article className='experience__details'>
            <IoLogoCss3 className='experience__details-icon'/>
            <div>
            <h4>CSS 3</h4>
            <small className='text-light'>Experienced</small>
            </div>
          </article>
          <article className='experience__details'>
            <SiJavascript className='experience__details-icon'/>
            <div>
            <h4>JavaScript</h4>
            <small className='text-light'>Experienced</small>
            </div>
          </article>
          <article className='experience__details'>
            <FaReact className='experience__details-icon'/>
            <div>
            <h4>React JS</h4>
            <small className='text-light'>Experienced</small>
            </div>
          </article>
          <article className='experience__details'>
            <FaBootstrap className='experience__details-icon'/>
           <div>
           <h4>BootStrap</h4>
            <small className='text-light'>Experienced</small>
           </div>
          </article>
          <article className='experience__details'>
            <SiTailwindcss className='experience__details-icon'/>
           <div>
           <h4>Tailwind CSS</h4>
            <small className='text-light'>Experienced</small>
           </div>
          </article>
        </div>
        </div>




        <div className="experience__backend">
        <h3>Backend & Other Development</h3>
        <div className="experience__content">
        <article className='experience__details'>
            <FaNode className='experience__details-icon'/>
           <div>
           <h4>Node JS</h4>
            <small className='text-light'>Intermediate</small>
           </div>
          </article>
          <article className='experience__details'>
            <SiJavascript className='experience__details-icon'/>
            <div>
            <h4>Express JS</h4>
            <small className='text-light'>Intermediate</small>
            </div>
          </article>
          <article className='experience__details'>
            <SiMongodb className='experience__details-icon'/>
            <div>
            <h4>MongoDB</h4>
            <small className='text-light'>Intermediate</small>
            </div>
          </article>
          <article className='experience__details'>
            <SiFirebase className='experience__details-icon'/>
            <div>
            <h4>Firebase</h4>
            <small className='text-light'>Intermediate</small>
            </div>
          </article>
          <article className='experience__details'>
            <SiRedux className='experience__details-icon'/>
           <div>
           <h4>Redux</h4>
            <small className='text-light'>Intermediate</small>
           </div>
          </article>
          <article className='experience__details'>
            <BsStripe className='experience__details-icon'/>
           <div>
           <h4>Stripe payments</h4>
            <small className='text-light'>Intermediate</small>
           </div>
          </article>


        </div>
        </div>
      </div> */}
    </section>
  );
};

export default Experience;