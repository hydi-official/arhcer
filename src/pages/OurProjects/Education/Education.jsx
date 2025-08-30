import React, { useState } from 'react';
import Modal from 'react-modal';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import home1 from '../../../assets/images/Hero1.jpg';
import home2 from '../../../assets/images/Hero2.jpg';
import home3 from '../../../assets/images/Hero6.jpg';
import edu3 from '../../../assets/images/edu3.jpg';
import { IoMdArrowDropdown } from "react-icons/io";

// Sample data for major approaches
const majorApproaches = [
  {
    id: 1,
    title: 'Promote access to quality education',
    subList: ['Curriculum development', 'Teacher training', 'Infrastructure improvement'],
  },
  {
    id: 2,
    title: 'Improve healthcare services',
    subList: ['Health education', 'Medical facilities enhancement', 'Community health initiatives'],
  },
  // Add more major approaches as needed
];

// Sample data for impact analysis
const impactAnalysis = [
  {
    category: 'Students',
    projects: 10,
    locations: ['Accra', 'Kumasi', 'Tamale'],
  },
  {
    category: 'Teachers',
    projects: 5,
    locations: ['Cape Coast', 'Sunyani', 'Ho'],
  },
  {
    category: 'Children',
    projects: 3,
    locations: ['Cape Coast', 'Sunyani', 'Ho'],
  },
  {
    category: 'Girls',
    projects: 15,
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
    title: 'Empowering Minds',
    description: 'Through our educational programs, we empower young minds to reach their full potential. From providing scholarships to offering skill development workshops, we ensure that every child has access to quality education and opportunities for growth.',
    content: `Empowering Minds is not just about providing textbooks and classrooms; it's about creating an environment where children can dream big and realize their aspirations. Our scholarship programs enable talented students from underprivileged backgrounds to pursue higher education and secure a brighter future. Additionally, our skill development workshops equip students with practical skills and knowledge that prepare them for the workforce, helping them become self-reliant and confident individuals.`
  },
  {
    id: 2,
    image: home2,
    title: 'Building Futures',
    description: 'Our commitment to building futures starts with education. We believe that education is the key to unlocking opportunities and breaking the cycle of poverty. By investing in schools, teachers, and educational resources, we lay the foundation for brighter futures.',
    content: 'Building Futures is our initiative to create a solid educational infrastructure that supports the holistic development of children and communities. We invest in building schools in remote areas, ensuring that children have access to quality education close to their homes. Additionally, we provide training and support for teachers to enhance the quality of education. Through these efforts, we aim to break down barriers to education and empower communities to build better futures for themselves.'
  },
  {
    id: 3,
    image: home3,
    title: 'Transforming Lives',
    description: 'Education has the power to transform lives, and we witness this transformation every day. From providing access to quality education to supporting lifelong learning, we are dedicated to transforming lives through education, one child at a time.',
    content: 'Transforming Lives is at the core of our educational initiatives. We believe that education is a fundamental human right and a powerful tool for social change. By providing access to quality education, we empower children to break free from the cycle of poverty and realize their full potential. Moreover, we support lifelong learning by offering adult education programs and vocational training, ensuring that individuals of all ages have the opportunity to acquire new skills and improve their livelihoods. Through these efforts, we are not just educating children; we are transforming lives and building a brighter future for generations to come.'
  },
];


const itemsPerPage = 3; // Number of items to display per page

const Education = () => {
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
    <section className="py-16 mt-8 bg-gray-50">
      <div className="container">


      <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">
      Education
    </h2>
                <div className="container mx-auto flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 mb-8 lg:mb-0 ">
        <img
                    src={edu3}
                    alt=""
                    className="w-full max-w-full h-auto"
                />
        </div>
        {/* Education Section */}
        <div className="w-full ml-[100px] mb-[300px] lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
          Why Education?
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          Naabans Foundation is dedicated to promoting equal access to quality education for individuals in underprivileged communities.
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

      

     
<section className="mb-4">
  <h2 className="text-3xl font-semibold mb-6">Stories of Change</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
    {showAllStories
      ? storiesOfChange.map(story => (
          <div
            key={story.id}
            className="bg-white p-6 rounded-md shadow-md"
            onClick={() => openModal(story)}
          >
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-48 object-cover mb-4 rounded-md"
            />
            <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))
      : storiesOfChange.slice(0, 3).map(story => (
          <div
            key={story.id}
            className="bg-white p-6 rounded-md shadow-md"
            onClick={() => openModal(story)}
          >
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-48 object-cover  mb-4 rounded-md"
            />
            <h3 className="text-lg font-semibold  mb-2">{story.title}</h3>
            <p className="text-gray-600">{story.description}</p>
          </div>
        ))}
  </div>
  <Link to="/all-stories">
    <button className="mt-8 bg-blue-500 text-white mb-8 px-4 py-2 rounded-md">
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
    <div className="flex  flex-col">
      <img
        src={selectedStory.image}
        alt={selectedStory.title}
        className="w-full h-32 object-cover mb-4 rounded-md"
      />
      <div className="flex flex-col justify-center">
        <h2 className="text-2xl font-semibold mb-2">{selectedStory.title}</h2>
        <p className="text-justify">{selectedStory.content}</p>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md" onClick={closeModal}>
          Close
        </button>
      </div>
    </div>
  )}
</Modal>


      </div>
    </section>
  );
};

export default Education;