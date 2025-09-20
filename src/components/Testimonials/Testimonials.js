import React from 'react';
import './Testimonials.css';
import img1 from '../../assets/images/avatar1.jpg'
import img2 from '../../assets/images/avatar2.jpg'
import img3 from '../../assets/images/avatar3.jpg'
import img4 from '../../assets/images/avatar4.jpg'


import { Autoplay, Pagination } from 'swiper';

import { Swiper, SwiperSlide} from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';



const Testimonials = () => {
  return (
    <section id='testimonials'>
      <h5>Review from clients</h5>
      <h2>Testimonials</h2>

      
      <Swiper className="container testimonials__container" 
      modules={[Autoplay, Pagination]}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      spaceBetween={40}
      slidesPerView={1}
      pagination={{ clickable: true }}>

        
        <SwiperSlide className='testimonial'>
          <div className="client__avatar">
            <img src={img1} alt="avatar1" />
            </div>
            <h5 className='client__name'>Lina</h5>
            <small className='client__review'>Rokon was very nice and attentive. It was easy to speak with him. He sent me the video very quickly and I am very satisfied with the results. Highly recommended.</small>

        </SwiperSlide>
        
        <SwiperSlide className='testimonial'>
          <div className="client__avatar">
            <img src={img2} alt="avatar2" />
            </div>
            <h5 className='client__name'>Labib Ahammed</h5>
            <small className='client__review'>excellent service, Rokon is very professional and dependable. goes above and beyond to get the job done.</small>

        </SwiperSlide>
        
        <SwiperSlide className='testimonial'>
          <div className="client__avatar">
            <img src={img3} alt="avatar3" />
            </div>
            <h5 className='client__name'>Emma Emily</h5>
            <small className='client__review'>This is the second time I have used this developer, brilliant service, very quick and he understood my requirements. Highly recommend ++++++</small>

        </SwiperSlide>
        
        <SwiperSlide className='testimonial'>
          <div className="client__avatar">
            <img src={img4} alt="avatar4" />
            </div>
            <h5 className='client__name'>Wesley Bates</h5>
            <small className='client__review'>Rokon is clearly talented and super fast. I’m so impressed with his service. Thank you Rokon, you’ll know I’ll be back</small>

        </SwiperSlide>
        

       
      </Swiper>
    </section>
  );
};

export default Testimonials;