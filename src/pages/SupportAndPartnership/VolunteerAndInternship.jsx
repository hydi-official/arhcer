import React, { useState } from 'react';
import { useSpring, animated } from 'react-spring';
import Modal from 'react-modal';
import { useForm } from 'react-hook-form';
import Hero1 from '../../assets/images/Hero1.jpg';
import { animateScroll as scroll } from 'react-scroll';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import SwiperCore from 'swiper';
import home2 from '../../assets/images/Hero11.jpg';
import home3 from '../../assets/images/Hero7.jpg';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import emailjs from 'emailjs-com';



SwiperCore.use([Navigation, Pagination, Scrollbar, A11y]);


const AnimatedText = ({ children }) => {
  const props = useSpring({
    opacity: 1,
    from: { opacity: 0 },
  });

  return <animated.div style={props}>{children}</animated.div>;
};

const VolunteerAndInternship = () => {
  const [volunteerModalIsOpen, setVolunteerModalIsOpen] = useState(false);
  const [internModalIsOpen, setInternModalIsOpen] = useState(false);

  const openVolunteerModal = () => setVolunteerModalIsOpen(true);
  const closeVolunteerModal = () => setVolunteerModalIsOpen(false);

  const openInternModal = () => setInternModalIsOpen(true);
  const closeInternModal = () => setInternModalIsOpen(false);

  const { register: volunteerRegister, handleSubmit: handleVolunteerSubmit } = useForm();
  const { register: internRegister, handleSubmit: handleInternSubmit } = useForm();

  const handleVolunteerFormSubmit = (data) => {
    // Handle volunteer form submission logic here
    emailjs.send("service_c3zjgq7", "template_copzpbq", data, "Y8uPpAz64MtqzpxV_")
      .then((response) => {
        console.log('Volunteer form submitted successfully:', response);
        closeVolunteerModal();
        scroll.scrollToTop({ duration: 500 });
      }, (error) => {
        console.error('Error submitting volunteer form:', error);
        // Handle error here
      });
  };

  const handleInternFormSubmit = (data) => {
    // Handle intern form submission logic here
    emailjs.send("service_c3zjgq7", "template_copzpbq", data, "Y8uPpAz64MtqzpxV_")
      .then((response) => {
        console.log('Intern form submitted successfully:', response);
        closeInternModal();
        scroll.scrollToTop({ duration: 500 });
      }, (error) => {
        console.error('Error submitting intern form:', error);
        // Handle error here
      });
  };






  
  const MODAL_STYLES = {
    overlay: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    content: {
      width: '50%',
      margin: 'auto',
      border: '1px solid #ccc',
      background: '#fff',
      overflow: 'auto',
      WebkitOverflowScrolling: 'touch',
      borderRadius: '4px',
      outline: 'none',
      padding: '20px',
    },
  };
  
  const modalProps = useSpring({
    opacity: volunteerModalIsOpen || internModalIsOpen ? 1 : 0,
    transform: volunteerModalIsOpen || internModalIsOpen ? 'translateY(0)' : 'translateY(-100%)',
  });


  const supportersSayData = [
    { id: 1, title: 'I’m Nana', image: Hero1, content: 'I am very proud to be a part of this amazing team. The dedication and passion of everyone involved inspire me every day to contribute my best.' },
    { id: 2, title: 'My name is Menphis', image: home2, content: 'Being a supporter here has been an incredible journey. The sense of community and shared purpose is what makes this organization stand out. I’m proud to play a role in making a positive impact.' },
    { id: 3, title: 'My name is Delice', image: home3, content: 'I joined this community with a commitment to making a difference. The camaraderie and collaborative spirit among supporters have made this experience truly rewarding. Together, we can achieve great things.' },
    { id: 4, title: 'I’m name is Micheal', image: home3, content: 'Being part of this team has been a transformative experience for me. The projects we undertake and the impact we create reflect the values that drew me here. It’s a privilege to contribute to such meaningful initiatives.' },
    { id: 5, title: 'My name is Phidelia', image: home2, content: 'Testimonial for supporter 5. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vehicula lacus eu justo luctus, vel tincidunt ipsum eleifend.' },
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



  return (
    
   


    <div>
      <section className="py-5 md:py-10 bg-slate-200 lg:py-16">
  <div className="container">
    <div className="flex flex-col-reverse md:flex-row justify-between gap-5 md:gap-3">
      <div className="w-full md:w-1/2 relative">
        <img src={Hero1} alt="" className="w-full max-w-full h-auto" />
      </div>

      <div className="w-full md:w-1/2 bg-gray-400">
        <AnimatedText>
        <h2 className="text-4xl px-3 mb-5 font-semibold text-white animate_animated animatefadeIn animate_delay-1s shadow-md">Voluntary and Internship</h2>
        </AnimatedText>
        <p className="text-gray-700 mt-4 px-4 text-white">
          Welcome to Naaban's NGO Foundation! We appreciate your interest in volunteering and interning with us. Your
          support can make a significant impact on our mission.
        </p>

        <p className="text-gray-700 mt-4 px-4 text-white">
          Whether you are a student, working professional, homemaker, or retired individual, we have opportunities for
          everyone. Explore the options and join us in making a positive change in the community.
        </p>

        <div className="md:absolute md:top-2/3 md:left-2/3 md:transform md:-translate-x-2/3 md:-translate-y-1/2 text-center">
          <button onClick={openVolunteerModal} className="bg-primaryColor text-white px-4 py-2 mb-6 md:mb-0 md:mr-4 md:inline-block">
            Volunteer
          </button>
          <button onClick={openInternModal} className="bg-green-500 text-white px-4 py-2 md:inline-block">
            Intern
          </button>
        </div>
      </div>
    </div>
  </div>
</section>


       
 {/* Volunteer Modal */}
 <Modal isOpen={volunteerModalIsOpen} onRequestClose={closeVolunteerModal} style={MODAL_STYLES}>
         <animated.div style={modalProps}>
           <div className="flex flex-col md:flex-row">
             {/* Image Section */}
             <div className="w-full md:w-1/2 p-4">
               <img src={Hero1} alt="Volunteer" className="w-full h-auto" />
             </div>
             {/* Form Section */}
             <div className="w-full md:w-1/2 p-4 overflow-y-auto max-h-screen">
               <form className="w-full" onSubmit={handleVolunteerSubmit(handleVolunteerFormSubmit)}>
         {/* Volunteer Form Fields */}
         <label className="mb-2">
           My name:
           <input {...volunteerRegister('name')} type="text" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Email id used for communication:
           <input {...volunteerRegister('email')} type="email" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Mobile number:
           <input {...volunteerRegister('mobile')} type="tel" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Whatsapp number:
           <input {...volunteerRegister('whatsapp')} type="tel" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           City:
           <input {...volunteerRegister('city')} type="text" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2 ">
           I am a:
           <select {...volunteerRegister('role')} required className="w-full bg-gray-100">
             <option value="School Student">School Student</option>
             <option value="College Student">College Student</option>
             <option value="Working professional">Working professional</option>
             <option value="Home maker">Home maker</option>
             <option value="Retired individual">Retired individual</option>
             <option value="Other">Other</option>
           </select>
         </label>
         {/* ... (Other form fields) */}
         <button type="submit" className="bg-blue-500 text-white px-4 py-2">
                   Submit
                 </button>
                 <button onClick={closeVolunteerModal} className="mt-2 bg-gray-300 text-gray-800 px-4 py-2">
                   Close
                 </button>
               </form>
             </div>
           </div>
         </animated.div>
       </Modal>

 {/* Intern Modal */}
 <Modal isOpen={internModalIsOpen} onRequestClose={closeInternModal} style={MODAL_STYLES}>
         <animated.div style={modalProps}>
           <div className="flex flex-col md:flex-row">
             {/* Image Section */}
             <div className="w-full md:w-1/2 p-4">
               <img src={Hero1} alt="Intern" className="w-full h-auto" />
             </div>
             {/* Form Section */}
             <div className="w-full md:w-1/2 p-4 overflow-y-auto max-h-screen">
               <form className="w-full" onSubmit={handleInternSubmit(handleInternFormSubmit)}>
         {/* Intern Form Fields */}
         <label className="mb-2">
           My name:
           <input {...internRegister('name')} type="text" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Email id used for communication:
           <input {...internRegister('email')} type="email" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Contact Number:
           <input {...internRegister('contactNumber')} type="tel" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           Whatsapp number:
           <input {...internRegister('whatsapp')} type="tel" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           City:
           <input {...internRegister('city')} type="text" required className="w-full bg-gray-100" />
         </label>
         <label className="mb-2">
           I am a:
           <select {...internRegister('role')} required className="w-full bg-gray-100">
             <option value="School Student">School Student</option>
             <option value="College Student">College Student</option>
             <option value="Working professional">Working professional</option>
             <option value="Home maker">Home maker</option>
             <option value="Retired individual">Retired individual</option>
             <option value="Other">Other</option>
           </select>
         </label>
         <label className="mb-2">
           I can intern:
           <select {...internRegister('availability')} required className="w-full bg-gray-100">
             <option value="Only on weekends">Only on weekends</option>
             <option value="Only on weekdays">Only on weekdays</option>
             <option value="Flexibly">Flexibly</option>
             <option value="Other">Other</option>
           </select>
         </label>
         <label className="mb-2">
           Duration:
           <select {...internRegister('duration')} required className="w-full bg-gray-100">
             <option value="Less than a month">Less than a month</option>
             <option value="1-3 months">1-3 months</option>
             <option value="3-6 months">3-6 months</option>
             <option value="More than 6 months">More than 6 months</option>
             <option value="Depends on how engaging the activity is">Depends on how engaging the activity is</option>
             <option value="Other">Other</option>
           </select>
         </label>
         <label className="mb-2">
           Upload your CV:
           <input {...internRegister('cv')} type="file" accept=".pdf, .doc, .docx" className="w-full bg-gray-100" />
         </label>
         {/* ... (Other form fields) */}
         <button type="submit" className="bg-green-500 text-white px-4 py-2">
                   Submit
                </button>
                <button onClick={closeInternModal} className="mt-2 bg-gray-300 text-gray-800 px-4 py-2">
                  Close
                </button>
              </form>
            </div>
          </div>
        </animated.div>
      </Modal>

                
       
 {/* Supporters Say Section */}
 <div className="bg-gray-200 py-4">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-4">What Supporters Say</h2>
          {/* Implement Swiper for supporter cards */}
       
            <Slider {...settings}>
            {supportersSayData .map((card) => (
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
</div>
  );
};

export default VolunteerAndInternship;
