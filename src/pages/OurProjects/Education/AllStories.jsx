import React from 'react';
import { useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import illustration1 from '../../../assets/images/Hero1.jpg';
import illustration2 from '../../../assets/images/Hero2.jpg';
import illustration3 from '../../../assets/images/Hero6.jpg';
import Modal from 'react-modal';


const AllStories = ({ openModal }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStory, setSelectedStory] = useState(null); 
    const storiesOfChange = [
      {
        id: 1,
        title: 'Empowering Young Minds',
        description: 'Supporting education for children and adolescents is crucial for their future success. Our program focuses on providing quality education and mentorship to empower young minds to reach their full potential.',
        image: illustration1,
        content: 'Our initiative involves establishing after-school programs, tutoring sessions, and scholarship opportunities for students from disadvantaged backgrounds. By investing in education, we believe we can break the cycle of poverty and create a brighter future for generations to come.',
      },
      {
        id: 2,
        title: 'Breaking Barriers: Girls in Education',
        description: 'Gender equality in education is essential for fostering social development and economic growth. Our project aims to remove barriers that prevent girls from accessing education and empower them to pursue their dreams.',
        image: illustration2,
        content: 'Through targeted interventions such as providing scholarships, building girls-only schools, and implementing awareness campaigns, we strive to ensure that every girl has the opportunity to receive a quality education. By investing in girls\' education, we can transform communities and build a more inclusive society.',
      },
      {
        id: 3,
        title: 'Community Transformation through Education',
        description: 'Education is the cornerstone of community development. Our comprehensive approach to education includes infrastructure development, teacher training, and curriculum enhancement to create a conducive learning environment for all.',
        image: illustration3,
        content: 'We collaborate with local stakeholders, government agencies, and educational institutions to identify needs and implement tailored solutions that address the specific challenges faced by each community. By empowering individuals through education, we are fostering sustainable development and driving positive change.',
      },
      {
        id: 4,
        title: 'Expanding Access to Quality Education',
        description: 'Expanding access to quality education is vital for ensuring equal opportunities for all. Our project focuses on building schools, providing educational materials, and training teachers to improve the overall quality of education.',
        image: illustration3,
        content: 'Through our efforts, we aim to reach marginalized communities and underserved populations, providing them with the resources and support they need to thrive. By investing in education, we are investing in the future of our communities and laying the foundation for a more equitable society.',
      },
      {
        id: 5,
        title: 'Promoting Lifelong Learning',
        description: 'Learning should be a lifelong journey. Our initiative encourages continuous education and skill development among community members, regardless of age or background.',
        image: illustration1,
        content: 'We offer adult education programs, vocational training workshops, and community-based learning opportunities to empower individuals to acquire new skills and knowledge. By promoting lifelong learning, we are creating a culture of self-improvement and personal growth within our communities.',
      },
      {
        id: 6,
        title: 'Empowering Communities Through Education',
        description: 'Education is a catalyst for social change. Our project empowers communities to address pressing issues and drive positive transformation through education and advocacy.',
        image: illustration2,
        content: 'We facilitate community-led initiatives, such as literacy campaigns, environmental education programs, and civic engagement workshops, to empower residents to take control of their future. By fostering a culture of education and empowerment, we are building resilient communities that can overcome challenges and thrive.',
      },
      {
        id: 7,
        title: 'Ensuring Inclusive Education for All',
        description: 'Inclusive education is the cornerstone of a just and equitable society. Our program advocates for the rights of marginalized groups and works to remove barriers to education for children with disabilities and other vulnerable populations.',
        image: illustration2,
        content: 'We collaborate with schools, policymakers, and advocacy groups to promote inclusive practices and provide support services for students with diverse learning needs. By ensuring that every child has access to quality education, we are building a more inclusive and compassionate society.',
      },
      {
        id: 8,
        title: 'Empowering Youth for Social Change',
        description: 'Young people have the power to drive social change. Our project empowers youth to become active agents of change in their communities through education, leadership development, and civic engagement.',
        image: illustration2,
        content: 'We provide youth leadership programs, mentorship opportunities, and platforms for civic participation to equip young people with the skills and confidence they need to create positive change. By investing in youth empowerment, we are building a brighter future for all.',
      },
    ];
    
    

  const closeModal = () => {
    setSelectedStory(null);
    setIsModalOpen(false);
  };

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
  
  return (
    <div>
    <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate__animated animate__fadeIn animate__delay-1s shadow-md">
      Education stories of change
    </h2>    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {storiesOfChange.map((story) => (
          <div key={story.id} className="bg-white p-6 rounded-lg shadow-md">
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-32 object-cover mb-4 rounded-md cursor-pointer"
              onClick={() => {
                setSelectedStory(story);
                setIsModalOpen(true);
              }}
            />
            <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
            <p className="text-gray-600 mb-4">{story.description}</p>
            <button
              className="text-primaryColor hover:underline focus:outline-none"
              onClick={() => {
                setSelectedStory(story);
                setIsModalOpen(true);
              }}
            >
              Read More <BsArrowRight className="inline" />
            </button>
          </div>
        ))}
      </div>
      <div className='mt-4 mb-4'>
      <Link to="/education">
            <button className="bg-gray-500 text-white px-4 py-2 rounded-md">
              Close and Go Back to Education
            </button>
          </Link>
          </div>
      

      {/* Modal for detailed story description */}
      <Modal
  isOpen={isModalOpen}
  onRequestClose={closeModal}
  style={modalStyles}
  contentLabel="Story Modal"
>
  {selectedStory && (
    <div className="flex flex-col items-center justify-center">
      <img
        src={selectedStory.image}
        alt={selectedStory.title}
        className="w-1/3 h-32 object-cover mb-4 rounded-md"
      />
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">{selectedStory.title}</h2>
        <p>{selectedStory.content}</p>
      </div>
      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md" onClick={closeModal}>
        Close
      </button>
    </div>
  )}
</Modal>

    </div>
  );
};

export default AllStories;