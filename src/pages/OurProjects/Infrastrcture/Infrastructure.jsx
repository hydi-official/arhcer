// Infrastructure.jsx
import React, { useState} from 'react';
import Modal from 'react-modal';
import { Link } from 'react-router-dom';
import home1 from '../../../assets/images/Infras1.jpg';
import home2 from '../../../assets/images/Infras2.jpg';
import home3 from '../../../assets/images/Infras3.jpg';
import { IoMdArrowDropdown } from "react-icons/io";



// Sample data for major approaches
const majorApproaches = [
  {
    id: 1,
    title: 'Promote access to quality infrastructure',
    subList: ['Construction projects', 'Community development', 'Technology enhancement'],
  },
  {
    id: 2,
    title: 'Invest in transportation infrastructure',
    subList: ['Road construction and maintenance', 'Public transportation systems', 'Port and airport development'],
  },
  {
    id: 3,
    title: 'Develop energy infrastructure',
    subList: ['Renewable energy projects', 'Electricity grid expansion', 'Energy efficiency initiatives'],
  },
  {
    id: 4,
    title: 'Enhance digital infrastructure',
    subList: ['Broadband internet access', 'Digital connectivity in rural areas', 'E-government services'],
  },
  // Add more major approaches as needed
];


// Sample data for impact analysis
const impactAnalysis = [
  {
    category: 'Community Projects',
    projects: 8,
    locations: ['Accra', 'Kumasi', 'Tamale'],
  },
  {
    category: 'Technology Initiatives',
    projects: 4,
    locations: ['Cape Coast', 'Sunyani', 'Ho'],
  },

  {
    category: 'Technology ',
    projects: 6,
    locations: ['Cape Coast', 'Sunyani', 'Ho'],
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
    title: 'Building Sustainable Infrastructure',
    description: 'Our NGO partnered with local communities to build sustainable infrastructure, such as water purification systems and renewable energy sources, improving access to clean water and electricity in remote areas.',
    content: 'Through collaborative efforts with local leaders and volunteers, we constructed water purification systems and installed solar panels in underserved communities. This infrastructure not only provided clean drinking water and reliable electricity but also empowered residents by creating job opportunities and fostering community resilience.',
  },

  {
    id: 2,
    image: home2,
    title: 'Improving Transportation Networks',
    description: 'We worked to improve transportation networks in rural regions, constructing roads and bridges to connect isolated communities and facilitate access to essential services such as healthcare and education.',
    content: 'Our team coordinated with government agencies and local stakeholders to identify key areas in need of transportation infrastructure. By building roads and bridges, we enabled easier access to markets, schools, and healthcare facilities, reducing travel time and enhancing economic opportunities for residents. These infrastructure improvements have significantly improved the quality of life for thousands of people in remote areas.',
  },

  {
    id: 3,
    image: home3,
    title: 'Renovating Public Facilities',
    description: 'Our NGO spearheaded the renovation of public facilities such as schools and community centers, providing safe and conducive environments for learning, gathering, and social activities.',
    content: 'Recognizing the importance of accessible public spaces, we initiated renovation projects in collaboration with local communities. By refurbishing schools, community centers, and healthcare clinics, we created modern, functional spaces that promote education, social interaction, and wellness. These renovated facilities have become hubs for community development, hosting various programs and services that empower residents and foster a sense of belonging.',
  },
  // Add more stories of change as needed
];


const itemsPerPage = 3; // Number of items to display per page

const Infrastructure = () => {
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
        <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate__animated animate__fadeIn animate__delay-1s shadow-md">
          Infrastructure
        </h2>
        <div className="container mx-auto flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0 infrastructure__section">
          </div>
          {/* Infrastructure Section */}
          <div className="w-full ml-[100px] mb-[300px] lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
              Why Infrastructure?
            </h2>
            <p className="text-base lg:text-lg mb-4 lg:mb-6">
              Naabans Foundation is committed to improving infrastructure in underprivileged communities to foster development and growth.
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
  <Link to="/infrastructure-stories">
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

export default Infrastructure;
