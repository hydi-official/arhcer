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
    title: 'Promote access to financial services',
    subList: ['Microfinance initiatives', 'Financial literacy programs', 'Digital banking solutions'],
  },
  {
    id: 2,
    title: 'Support entrepreneurship and small businesses',
    subList: ['Startup incubators', 'Small business loans', 'Business mentorship programs'],
  },
  {
    id: 3,
    title: 'Invest in infrastructure development',
    subList: ['Road construction', 'Energy infrastructure projects', 'Telecommunications expansion'],
  },
  {
    id: 4,
    title: 'Encourage sustainable agriculture practices',
    subList: ['Promotion of organic farming', 'Implementation of water management systems', 'Training in agroforestry techniques'],
  },
  {
    id: 5,
    title: 'Foster innovation and technology adoption',
    subList: ['Tech hubs and innovation centers', 'Training in digital skills', 'Encouraging adoption of new technologies'],
  },
  // Add more major approaches as needed
];

const impactAnalysis = [
  {
    category: 'Entrepreneurs',
    projects: 20,
    locations: ['Accra', 'Kumasi', 'Takoradi'],
  },
  {
    category: 'Small businesses',
    projects: 30,
    locations: ['Cape Coast', 'Tamale', 'Sunyani'],
  },
  {
    category: 'Farmers',
    projects: 25,
    locations: ['Bolgatanga', 'Wa', 'Koforidua'],
  },
  {
    category: 'Youth employment',
    projects: 15,
    locations: ['Techiman', 'Sekondi-Takoradi', 'Ho'],
  },
  // Add more impact analysis data as needed
];


const modalStyles = {
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    width: '50%',
    height: '50%',
    margin: 'auto',
    border: '1px solid #ccc',
    background: '#fff',
    overflow: 'auto',
    WebkitOverflowScrolling: 'touch',
    borderRadius: '4px',
    outline: 'none',
    padding: '50px',
  },
};
// Sample data for stories of change
const economicStoriesOfChange = [
  {
    id: 1,
    image: home1,
    title: 'Empowering Entrepreneurs',
    description: 'This initiative focuses on empowering entrepreneurs to start and grow their businesses. Through training programs, access to finance, and mentorship opportunities, we aim to create a thriving ecosystem for entrepreneurship.',
    content: 'Our programs provide aspiring entrepreneurs with the knowledge, skills, and resources they need to succeed in their ventures. From business planning to marketing strategies, we offer comprehensive support to help entrepreneurs realize their dreams and contribute to economic growth.',
  },
  {
    id: 2,
    image: home2,
    title: 'Financial Literacy for All',
    description: 'This initiative aims to promote financial literacy and empower individuals to make informed decisions about their finances. Through workshops, educational campaigns, and digital tools, we strive to increase financial inclusion and economic resilience.',
    content: 'Our financial literacy programs cover topics such as budgeting, saving, investing, and managing debt. By equipping individuals with the knowledge and skills to navigate the financial landscape, we empower them to build a secure and prosperous future for themselves and their families.',
  },
  {
    id: 3,
    image: home3,
    title: 'Promoting Sustainable Development',
    description: 'This initiative focuses on promoting sustainable development practices that balance economic growth with environmental conservation and social equity. Through research, advocacy, and community engagement, we work towards a future where development is sustainable and inclusive.',
    content: 'We collaborate with governments, businesses, and civil society organizations to promote sustainable development goals and implement innovative solutions. By integrating economic, social, and environmental considerations into decision-making processes, we strive to create lasting positive change for people and the planet.',
  },
  // Add more stories of change as needed
];


const itemsPerPage = 3; // Number of items to display per page

const EconomicDevelopment = () => {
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
  const cardContainerClasses = 'flex justify-between gap-8 mt-8';
  const cardClasses = 'w-1/3 p-4 border border-gray-300 rounded cursor-pointer';

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">


      <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">
      Economic Development
    </h2>
                <div className="container mx-auto flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 mb-8 lg:mb-0 education__section">
        </div>
        {/* Education Section */}
        <div className="w-full ml-[100px] mb-[300px] lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
          Why Economic Development?
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          Economic development holds a central position in the mission of Naabans Foundation, as the organization recognizes its pivotal role in fostering sustainable 
          and inclusive growth within underprivileged communities. By focusing on economic development, the foundation aims to empower individuals
           and communities with the tools and resources needed to break the cycle of poverty.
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
  <div className={`${cardContainerClasses} flex flex-wrap`}>
    {showAllStories
      ? storiesOfChange.map(story => (
          <div
            key={story.id}
            className={`${cardClasses} w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4 p-4`}
            onClick={() => openModal(story)}
          >
            <img src={story.image} alt={story.title} className="w-full h-48 object-cover mb-4 rounded-md" />
            <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))
      : economicStoriesOfChange.slice(0, 3).map(story => (
          <div
            key={story.id}
            className={`${cardClasses} w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4 p-4`}
            onClick={() => openModal(story)}
          >
            <img src={story.image} alt={story.title} className="w-full h-48 object-cover mb-4 rounded-md" />
            <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))}
  </div>
  <Link to="/economicdevelopment-stories">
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

export default EconomicDevelopment;