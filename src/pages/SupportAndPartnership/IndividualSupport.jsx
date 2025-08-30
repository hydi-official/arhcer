import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import Hero1 from '../../assets/images/Hero1.jpg';
import home2 from '../../assets/images/Hero11.jpg';
import home3 from '../../assets/images/Hero7.jpg';
import NGO from '../../assets/images/NGO Project_ Float.mp4';
import SwiperCore from 'swiper';
import { useSpring, animated } from 'react-spring';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import indi from '../../assets/images/imdi.avif';

SwiperCore.use([Navigation, Pagination, Scrollbar, A11y]);

const ourSupportersActionData = [
  { id: 1, video: NGO },
  { id: 2, video: NGO },
  { id: 3, video: NGO },
  { id: 4, video: NGO },
  { id: 5, video: NGO },
  { id: 6, video: NGO },
  { id: 7, video: NGO },
  // ... add more data
];

const supportersSayData = [
  { id: 1, title: 'I’m Nana', image: Hero1, content: 'I am very proud to be a part of this amazing team. The dedication and passion of everyone involved inspire me every day to contribute my best.' },
  { id: 2, title: 'My name is Menphis', image: home2, content: 'Being a supporter here has been an incredible journey. The sense of community and shared purpose is what makes this organization stand out. I’m proud to play a role in making a positive impact.' },
  { id: 3, title: 'My name is Delice', image: home3, content: 'I joined this community with a commitment to making a difference. The camaraderie and collaborative spirit among supporters have made this experience truly rewarding. Together, we can achieve great things.' },
  { id: 4, title: 'I’m name is Micheal', image: home3, content: 'Being part of this team has been a transformative experience for me. The projects we undertake and the impact we create reflect the values that drew me here. It’s a privilege to contribute to such meaningful initiatives.' },
];


const AnimatedText = ({ children }) => {
    const props = useSpring({
      opacity: 1,
      from: { opacity: 0 },
    });
  
    return <animated.div style={props}>{children}</animated.div>;
  };

const IndividualSupport = () => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeSupporterIndex, setActiveSupporterIndex] = useState(0);

  const handleVideoSwipe = (direction) => {
    const nextIndex = direction === 'right' ? activeVideoIndex + 1 : activeVideoIndex - 1;
    const newIndex = (nextIndex + ourSupportersActionData.length) % ourSupportersActionData.length;
    setActiveVideoIndex(newIndex);
  };

  const handleSupporterSwipe = (direction) => {
    const nextIndex = direction === 'right' ? activeSupporterIndex + 1 : activeSupporterIndex - 1;
    const newIndex = (nextIndex + supportersSayData.length) % supportersSayData.length;
    setActiveSupporterIndex(newIndex);
  };


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Display fewer slides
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
    cssEase: "linear",
    margin: '0 20px', // Add margin between slides
  };



  return (
    <div className='mb-10'>
    
      <section className="py-5 bg-slate-200 md:py-10 lg:py-16">
    <div className="container">
        <div className="flex flex-col-reverse md:flex-row justify-between gap-6 md:gap-3">
        <div className="w-full md:w-1/2">
                <img
                    src={Hero1}
                    alt=""
                    className="w-full max-w-full h-auto"
                />
            </div>
            <div className="w-full md:w-1/2 bg-gray-400">
            <AnimatedText>
            <div className="text-center  ">
            <h2 className="text-4xl mb-5  text-gray-800 font-semibold animate_animated animatefadeIn animate_delay-1s shadow-md">Individual Support</h2>
              <p className="text-lg text__para text-gray-800 font-semibold">Welcome to a community where your contributions matter. The world needs your voice, your passion, and your commitment to positive change.</p>
              <p className="text-lg text__para text-gray-800 font-semibold"> At Naaban’s Foundation, our commitment to making a positive impact is at the core of everything we do. We take pride in providing top-notch service and building strong relationships with our supporters.</p>
              <p className="text-lg text__para text-gray-800 font-semibold"> We believe in the power of individuals to make a difference.
              </p>
            </div>
          </AnimatedText>

                
            </div>

          
        </div>
    </div>
</section>

     {/* Paragraphs Section */}
<div className="bg-gray-100 py-8">
  <div className="container mx-auto text-black">
    <p className="text-lg mb-4">
      At Naaban’s, we pride ourselves on providing top-notch service and building strong relationships with our customers. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eleifend mi vel justo cursus, sed ullamcorper velit semper. Proin malesuada justo in lacus eleifend fringilla. Nullam bibendum nulla et velit consequat, vel eleifend libero tincidunt.
    </p>
    <p className="text-lg mb-4">
      Our commitment to excellence is reflected in the testimonials of our valued customers. Vivamus vel justo sit amet dui aliquam suscipit. Sed ultricies mi nec bibendum varius. Integer euismod sapien vel tortor facilisis, id lacinia lacus condimentum. Fusce tincidunt urna eu urna dapibus, nec consectetur leo luctus. Maecenas vestibulum justo id metus tincidunt fringilla.
    </p>
    <p className="text-lg mb-4">
    At Naaban’s, we pride ourselves on providing top-notch service and building strong relationships with our customers. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eleifend mi vel justo cursus, sed ullamcorper velit semper. Proin malesuada justo in lacus eleifend fringilla. Nullam bibendum nulla et velit consequat, vel eleifend libero tincidunt.
    </p>
  </div>
</div>


      {/* Video Cards Section */}
      <div className="bg-white py-8">
        <div className="container mx-auto">
          <h2 className="text-2xl text-black font-bold mb-4">Our Supporters in Action</h2>
          {/* Implement Swiper for video cards */}
          <Slider {...settings}>
            
            {ourSupportersActionData.map((card, index) => (
              <div key={index}>
                <video className="w-full h-60 object-cover px-4 swiper-hover" src={card.video} controls />
              </div>
            ))}
          </Slider>
        </div>
      </div>

  {/* Supporters Say Section */}
<div className="bg-gray-200 py-8">
  <div className="container mx-auto">
    <h2 className="text-2xl font-bold mb-4">What Supporters Say</h2>
    {/* Implement Swiper for supporter cards */}
    <Slider {...settings}>
            {supportersSayData.map((card) => (
              <div key={card.id} className='testimonial-item mx-auto my-4' style={{ marginRight: '20px' }}> {/* Add margin here */}
                <div className="w-full h-[300px] swiper-hover">
                  <img className="w-full h-2/3 object-cover mb-4 px-4" src={card.image} alt={card.title} />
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


    </div>
  );
};

export default IndividualSupport;