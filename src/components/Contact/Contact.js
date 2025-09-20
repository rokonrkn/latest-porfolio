import React, { useRef, useState } from 'react';
import './Contact.css';
import {MdOutlineEmail} from 'react-icons/md';
import {RiMessengerLine} from 'react-icons/ri';
import {BsWhatsapp} from 'react-icons/bs';
import emailjs from '@emailjs/browser';

const Contact = () => {

  const [success, setSuccess]  = useState('')

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_waa7iu6', 'template_x0ubfj7', form.current, 'PaG4tdycE-NYIH2Fi')
    e.target.reset()
    setSuccess("Email send succesfuly")
  };

  return (
    <section id='contact'>
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <div className="contact__options">

          <article className='contact__option'>
            <MdOutlineEmail className='contact__option-icon'/>
            <h4>Email</h4>
            <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new" target="_blank" >Send a message </a>
          </article>

          <article className='contact__option'>
            <BsWhatsapp className='contact__option-icon'/>
            <h4>WhatsApp</h4>
            <a href="https://whatsapp.com/dl/" target="_blank" >Send a message </a>
          </article>

        </div>
        {/* END OF CONTACT OPTIONS */}
        <form ref={form} onSubmit={sendEmail }>
        <input type="text" name='name' placeholder='Your Full Name' required />
        <input type="email" name='email' placeholder='Your Email' required />
       <textarea name="message" rows="7" placeholder='Your Message' required></textarea>
       <button type='submit' className='btn btn-primary'>Send Message</button>

        </form>
        <small>{success}</small>
      </div>
    </section>
  );
};

export default Contact;