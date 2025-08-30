import React, { useState } from 'react';
import Modal from 'react-modal';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import home1 from '../../../assets/images/Hero1.jpg';
import home2 from '../../../assets/images/Hero2.jpg';
import home3 from '../../../assets/images/Hero6.jpg';
import { IoMdArrowDropdown } from "react-icons/io";


// Sample data for major approaches
const majorApproaches = [
  {
    id: 1,
    title: 'Improve access to healthcare services',
    subList: ['Healthcare infrastructure development', 'Training healthcare professionals', 'Mobile health clinics'],
  },
  {
    id: 2,
    title: 'Enhance health education and awareness',
    subList: ['Community health education programs', 'Awareness campaigns on disease prevention', 'Health literacy initiatives'],
  },
  {
    id: 3,
    title: 'Strengthen primary healthcare systems',
    subList: ['Establishment of community health centers', 'Expansion of vaccination programs', 'Integration of maternal and child health services'],
  },
  {
    id: 4,
    title: 'Address public health challenges',
    subList: ['Disease surveillance and response', 'Water and sanitation projects', 'Nutrition improvement programs'],
  },
  // Add more major approaches as needed
];

const impactAnalysis = [
  {
    category: 'Patients',
    projects: 25,
    locations: ['Accra', 'Kumasi', 'Tema'],
  },
  {
    category: 'Healthcare professionals',
    projects: 15,
    locations: ['Cape Coast', 'Tamale', 'Sunyani'],
  },
  {
    category: 'Children',
    projects: 20,
    locations: ['Bolgatanga', 'Wa', 'Ho'],
  },
  {
    category: 'Elderly',
    projects: 10,
    locations: ['Sekondi-Takoradi', 'Koforidua', 'Techiman'],
  },
  // Add more impact analysis data as needed
];


const modalStyles = {
  content: {
    width: '90%', // Adjust width for mobile
    maxWidth: '600px', // Set maximum width for larger screens
    margin: 'auto', // Center the modal horizontally
    maxHeight: '80vh', // Adjust maximum height for mobile
    overflowY: 'auto', // Enable scrolling if content overflows vertically
    borderRadius: '8px', // Add rounded corners
    padding: '20px', // Add padding around the content
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adjust overlay color and opacity
  },
};
// Sample data for stories of change
const storiesOfChange = [
  {
    id: 1,
    image: home1,
    title: 'Improving Access to Healthcare',
    description: 'Our NGO is dedicated to improving access to healthcare services for underserved communities, ensuring that everyone has the opportunity to receive quality medical care regardless of their socio-economic status.',
    content: 'Through mobile clinics, community health centers, and outreach programs, we bring essential healthcare services directly to people in remote areas. Our team of healthcare professionals provides medical screenings, vaccinations, maternal care, and treatment for common illnesses, empowering individuals to take charge of their health and well-being.',
  },
  {
    id: 2,
    image: home2,
    title: 'Building Health Infrastructure',
    description: 'We believe that investing in health infrastructure is essential for improving health outcomes and strengthening healthcare systems. Our NGO partners with local communities and governments to build and renovate healthcare facilities, including hospitals, clinics, and maternity wards.',
    content: 'By expanding access to modern medical equipment, essential medicines, and skilled healthcare personnel, we ensure that communities have the resources they need to address their healthcare needs effectively. These investments in health infrastructure not only save lives but also create employment opportunities and stimulate economic development.',
  },
  {
    id: 3,
    image: home3,
    title: 'Preventing Disease and Promoting Wellness',
    description: 'Prevention is key to promoting wellness and reducing the burden of disease. Our NGO focuses on preventive healthcare measures such as immunizations, health education, and community outreach programs to empower individuals to adopt healthy behaviors and lifestyles.',
    content: 'Through health education workshops, nutritional counseling, and hygiene promotion campaigns, we raise awareness about the importance of preventive healthcare and empower individuals to make informed decisions about their health. By addressing underlying social determinants of health and promoting healthy living practices, we aim to prevent diseases before they occur and improve overall community well-being.',
  },
];


const itemsPerPage = 3; // Number of items to display per page

const HealthCare = () => {
  const [showSubMenu, setShowSubMenu] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const [showAllStories, setShowAllStories] = useState(false); // Define showAllStories here
  const [currentPage, setCurrentPage] = useState(0);


  const openModal = (story) => {
    setSelectedStory(story);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedStory(null);
    setIsModalOpen(false);
  };
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const paginatedImpactAnalysis = impactAnalysis.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );
  // Tailwind CSS classes for styling
  const cardContainerClasses = 'flex flex-wrap justify-center gap-4 sm:justify-start';
  const cardClasses = 'w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4 cursor-pointer';

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">


      <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">
      Health Care
    </h2>
                <div className="container mx-auto flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 mb-8 lg:mb-0 education__section">
        </div>
        {/* Education Section */}
        <div className="w-full ml-[100px] mb-[300px] lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
          Why Health Care?
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          Naabans Foundation places a strong emphasis on health as a core element of its mission for holistic community development.
           The organization is committed to addressing various health-related issues, including preventive care, access to medical facilities, and community health education. 
           Through strategic partnerships, innovative programs, and community engagement, Naabans Foundation aims to make a sustainable impact on health outcomes, fostering resilient communities where individuals can thrive.
        </p>
          <h2 className="text-3xl font-semibold mb-6">Approaches</h2>
          <ul>
            {majorApproaches.map(approach => (
              <li key={approach.id} className="mb-4">
                <div
                  className="cursor-pointer text-blue-500"
                  onClick={() => setShowSubMenu(showSubMenu === approach.id ? null : approach.id)}
                >
                  {approach.title} <IoMdArrowDropdown />
                </div>
                {showSubMenu === approach.id && (
                  <ul className="list-disc pl-8">
                    {approach.subList.map((subItem, index) => (
                      <li key={index}>{subItem}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
        

     {/* Impact Analysis Section */}
     <section className="mb-3">
          <h2 className="text-3xl mb-1 font-semibold">Impact Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedImpactAnalysis.map((item) => (
              <div key={item.category} className="bg-white p-6 rounded-md shadow-md">
                <h3 className="text-lg font-semibold mb-2">{item.category}</h3>
                <p>Projects: {item.projects}</p>
                <p>Locations: {item.locations.join(', ')}</p>
              </div>
            ))}
          </div>
          
          {/* Custom Pagination */}
          <div className="flex mt-4">
            {[...Array(Math.ceil(impactAnalysis.length / itemsPerPage))].map((_, index) => (
              <button
                key={index}
                className={`px-3 py-2 mx-1 rounded ${
                  currentPage === index ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-700'
                }`}
                onClick={() => handlePageChange(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </section>

      

     
        {/* Stories of Change Section */}
        <section className="mb-4">
  <h2 className="text-3xl font-semibold mb-6">Stories of Change</h2>
  <div className={cardContainerClasses}>
    {showAllStories
      ? storiesOfChange.map(story => (
          <div
            key={story.id}
            className={cardClasses}
            onClick={() => openModal(story)}
          >
            <img src={story.image} alt={story.title} className="w-full h-48 object-cover mb-4 rounded-md" />
            <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))
      : storiesOfChange.slice(0, 3).map(story => (
          <div
            key={story.id}
            className={cardClasses}
            onClick={() => openModal(story)}
          >
            <img src={story.image} alt={story.title} className="w-full h-48 object-cover mb-4 rounded-md" />
            <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))}
  </div>
  <Link to="/healthcare-stories">
    <button className="mt-8 bg-blue-500 text-white px-4 py-2 rounded-md">
      {showAllStories ? 'Show Less' : 'View More'}
    </button>
  </Link>
</section>

        {/* Modal for Stories */}
        <Modal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          style={modalStyles}
        >
          {selectedStory && (
            <>
            <div className="flex">
            <img
              src={selectedStory.image}
              alt={selectedStory.title}
              className="w-1/3 h-32 object-cover mb-4 rounded-md"
            />
            <div className="ml-4">
              <h2 className="text-2xl font-semibold mb-2">{selectedStory.title}</h2>
              <p>{selectedStory.content}</p>
              <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md" onClick={closeModal}>
                Close
              </button>
            </div>
            </div>
            </>
          )}
        </Modal>

      </div>
    </section>
  );
};

export default HealthCare;