import React from 'react';

import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import illustration1 from '../assets/images/illustration1.jpg';
import illustration2 from '../assets/images/Illustration2.webp';
import illustration3 from '../assets/images/illustration3.png';
import Hero1 from '../assets/images/Hero1.jpg';
import {Link} from 'react-router-dom';
import FaqList from "../components/Faq/FaqList";
import SwiperCore from 'swiper';
import { useSpring, animated } from 'react-spring';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import clean_water from '../assets/images/clean_water.png';
import health_clinic from '../assets/images/health_clinic.jpg';
import ict_lab from '../assets/images/ict_lab.jpg';
import school_building from '../assets/images/school-building.jpg';
import scholarship_program from '../assets/images/scholarship_program.avif';
import community_library from '../assets/images/community_library.jpg';
import medical_supplies_donation from '../assets/images/medical_supplies_donation.webp';
import school_renovation from '../assets/images/school_renovation.jpeg';
import edi from '../assets/images/edi.jpg';
import testi2 from '../assets/images/testi2.jpg';
import testi3 from '../assets/images/testi3.jpeg';
import testi5 from '../assets/images/testi5.jpg';
import doctor_img03 from '../assets/images/doctor-img03.png';
import about from '../assets/images/about.png'

SwiperCore.use([Navigation, Pagination, Scrollbar, A11y]);

const AnimatedText = ({ children }) => {
    const props = useSpring({
      opacity: 1,
      from: { opacity: 0 },
    });
  
    return <animated.div style={props}>{children}</animated.div>;
  };

  const latesupdates = [
    { id: 1, title: 'New School Building Completed', image: school_building, content: 'We have completed the construction of a new school building in a rural community, providing better facilities for students.' },
    { id: 2, title: 'Health Clinic Outreach Program', image: health_clinic, content: 'Our foundation organized a health clinic outreach program, offering free medical check-ups and consultations to underserved communities.' },
    { id: 3, title: 'Clean Water Initiative Launched', image: clean_water , content: 'Launching a clean water initiative to provide access to safe drinking water in remote areas, promoting better health and sanitation.' },
    { id: 4, title: 'ICT Lab Establishment', image: ict_lab , content: 'Establishing an ICT lab in a local school to enhance digital literacy among students and equip them with essential skills for the future.' },
    { id: 6, title: 'Scholarship Program Expansion', image: scholarship_program, content: 'Expanding our scholarship program to support more underprivileged students in pursuing higher education.' },
     { id: 7, title: 'Community Library Inauguration', image: community_library, content: 'Inaugurating a community library to promote reading culture and provide access to educational resources.' },
     { id: 8, title: 'Medical Supplies Donation Drive', image: medical_supplies_donation, content: 'Organizing a donation drive to provide essential medical supplies to local healthcare facilities.' },
    { id: 9, title: 'Renovation of School Infrastructure', image: school_renovation, content: 'Initiating the renovation of school infrastructure to create conducive learning environments for students.' },
 
  ];
  
 
  
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, // Adjust autoplay speed as needed
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  
  const testimonialData = [
    {
      name: 'Nana Essel',
      text: `Working with Naaban's Foundation has been an incredibly rewarding experience. They are dedicated to making a real difference in the community and have a profound impact on the lives of those they serve.`,
      image:testi2,
    },
    {
      name: 'Emerald Manches',
      text: `I cannot express enough gratitude for the support provided by Naaban's Foundation. Their commitment to empowering individuals and communities is truly inspiring.`,
      image:edi,
    },
    {
      name: 'Oliva Dart',
      text: `Naaban's Foundation goes above and beyond to address the needs of the community. Their passion and dedication are evident in everything they do.`,
    image :testi5,
  },
    {
      name: 'John Doe',
      text: `I am impressed by the professionalism and dedication of Naaban's Foundation. Their efforts have made a significant impact on the lives of many.`,
      image :testi2,
    },
    {
      name: 'Jane Smith',
      text: `Naaban's Foundation provides invaluable support to the community. Their work is commendable, and I am grateful for their contributions.`,
      image :testi3,
    },

    {
      name: 'Dask Brown',
      text: `I am continually amazed by the dedication of Naaban's Foundation to improving the lives of those in need. Their impact is far-reaching and deeply appreciated.`,
      image :testi5,
    },

 
     {
      name: 'William Taylor',
      text: `Naaban's Foundation has had a profound impact on the community, providing essential resources and support to those in need. Their dedication to serving others is truly commendable.`,
      image :edi,
    },

    {
      name: 'Michael Clark',
      text: `Naaban's Foundation exemplifies what it means to be a force for good in the world. Their tireless efforts have brought hope and opportunity to countless individuals.`,
      image :about,
     },
    {
      name: 'Sophia Martinez',
      text: `I am grateful to have had the opportunity to work with Naaban's Foundation. Their commitment to creating positive change is truly inspiring, and I look forward to continuing to support their important work.`,
      image :testi3,
     },
     {
      name: 'David Johnson',
      text: `I have seen firsthand the positive influence of Naaban's Foundation. Their commitment to social change is truly inspiring.`,
      image :doctor_img03,
     },
  
  ];
  

const Home = () => {
    return(
<>
        {/* ======hero section===*/}  
        <section className="hero__section pt-[60px] 2xl:h-[800px]">
            <div className="container">
                <div className="flex flex-col lg:flex-row gap-[90px] items-center justify-between">

        {/* ======hero content===*/}
        <AnimatedText>

        <div>
            <div className="">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-white mb-2 shadow-lg">
  Welcome to Naabans Foundation
</h1>

<Link to="/contact">
<button className='mt-[200px] bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-300'>Lets have a chat</button>
</Link>
   
            </div>
           

        </div>
        </AnimatedText>
                   
                </div>
            </div>
        </section>


        
        <section>
            <div className="container bg-gray-50">
            <div className="">
            <h2 className="text-2xl lg:text-4xl text-center font-[500]">Transforming Lives through Health and Sustainable Development</h2>
                <p className="text-sm text__para lg:text-base ">
                    <ul>
                   <li>Naabans Foundation is a non-profit organization deeply committed to instigating positive change and enhancing the lives of individuals in underprivileged communities. We firmly believe in equal access to vital resources, high-quality education, and opportunities for sustainable development.</li> <br>
                </br>
                <li>We are dedicated to implementing innovative projects and sustainable initiatives, taking a proactive approach to address the distinct challenges of each community. Our focus areas encompass education, infrastructure, healthcare, and economic development, striving to bring about social, economic, and environmental progress.</li>
                <br>
                </br>
                <li>Beyond project-based endeavors, Naabans Foundation actively engages in advocacy efforts, amplifying the voices of those in need. Our mission is to drive systemic change and ensure the prioritization of underprivileged communities well-being and advancement.</li>
                </ul></p>

            </div>

                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]">
                <div className="py-[30px] px-5">
                        <div className="flex items-center justify-center">
                            <img src={illustration1} className='w-[400px] h-[280px]' alt=""/>
                        </div>

                        <div className="mt-[30px]">
                            <h2 className="text-[26px] leading-9 text-headingColor font-[700] text-center ">Improving Quality Education</h2>
                            <p className="text-[16px] leading-7 text-textColor font-[400] mt-4 text-center">
                            We are dedicated to enhancing quality education in underprivileged communities, implementing initiatives
                             that range from infrastructure development to vocational training.
                      
                        </p>
                        </div>



                    </div>

                    <div className="py-[30px] px-5">
                        <div className="flex items-center justify-center">
                            <img src={illustration2}  alt=""/>
                        </div>

                        <div className="mt-[30px]">
                            <h2 className="text-[26px] leading-9 text-headingColor font-[700] text-center ">Providing Quality Health Care</h2>
                            <p className="text-[16px] leading-7 text-textColor font-[400] mt-4 text-center">
                            Naabans Foundation is committed to delivering quality healthcare services to underprivileged communities, focusing on 
                            initiatives that enhance access, improve healthcare infrastructure, and promote overall well-being.                      
                        </p>
                        </div>



                    </div>

                    <div className="py-[30px] px-5">
                        <div className="flex items-center justify-center">
                            <img src={illustration3} className='w-[400px] h-[280px]' alt=""/>
                        </div>

                        <div className="mt-[30px]">
                            <h2 className="text-[26px] leading-9 text-headingColor font-[700] text-center ">Infrastructure</h2>
                            <p className="text-[16px] leading-7 text-textColor font-[400] mt-4 text-center">
                            Naabans Foundation is dedicated to improving the infrastructure of underprivileged communities, striving to
                             create sustainable and resilient environments. 
                      
                        </p>
                        </div>



                    </div>
                </div>
            </div>
        </section>
               






                {/* ===== Latest Updates section ===== */}


                <div className="bg-gray-200 py-8">
  <div className="container mx-auto">
    <marquee><h2 className="text-2xl font-bold mb-4">Latest Updates</h2></marquee>
    {/* Implement Swiper for supporter cards */}
    <Slider {...settings}>
      {latesupdates.map((card) => (
        <div key={card.id} className='testimonial-item mx-auto my-4'>
          <div className="w-full h-[300px] swiper-hover" style={{ margin: '0 10px' }}> {/* Add margin style */}
            <img className="w-full h-2/3 object-cover px-4" src={card.image} alt={card.title} />
            <div className=" text-black p-4 h-full">
              <h3 className="text-lg text-black font-bold mb-2">{card.title}</h3>
              <p className="text-black">{card.content}</p>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  </div>
</div>



                {/* ===== faq section ===== */}
                <section className="py-10 md:py-20 lg:py-32">
    <div className="container">
        <div className="flex flex-col-reverse md:flex-row justify-between gap-6 md:gap-0">
            <div className="w-full md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-0">
                    Frequently Asked Questions
                </h2>

                <FaqList />
            </div>

            <div className="w-full md:w-1/2">
                <img
                    src={Hero1}
                    alt=""
                    className="w-full max-w-full h-auto"
                />
            </div>
        </div>
    </div>
</section>


                {/* ===== testimonial ===== */}
    
                <section className='py-6 bg-gray-50'>
      <div>
        <h2 className="text-2xl font-bold text-center mb-4">Testimonials</h2>
      </div>
      <Slider {...settings}>
        {testimonialData.map((testimonial, index) => (
          <div key={index} className='testimonial-item mx-auto my-4'>
            <div className='flex flex-col items-center'>
              <img src={testimonial.image} alt="" className='w-20 mt-8 mb-4 rounded-full' />
              <h2 className='text-lg font-bold'>{testimonial.name}</h2>
              <p className='text-sm text-center text-dark'>{testimonial.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
    {/* ===== testimonial end ===== */}
                </>

 

);
};

export default Home;