
import React from 'react';
import { useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import illustration1 from '../../../assets/images/Infras1.jpg';
import illustration2 from '../../../assets/images/Infras2.jpg';
import illustration3 from '../../../assets/images/Infras3.jpg';
import Modal from 'react-modal';


const InfrastructureStories = ({ openModal }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStory, setSelectedStory] = useState(null); 
    const storiesOfChange = [
      {
        id: 1,
        title: 'Empowering Young Minds',
        description: 'Our NGO is dedicated to empowering young minds by providing access to quality education and opportunities for personal and intellectual growth.',
        image: illustration1,
        content: 'Through initiatives such as mentorship programs, scholarship opportunities, and educational workshops, we strive to inspire and support young individuals in pursuing their dreams. By investing in education, we believe in nurturing future leaders who will drive positive change in their communities and beyond.',
      },
      {
        id: 2,
        title: 'Breaking Barriers: Girls in Education',
        description: 'We are committed to breaking down barriers and promoting gender equality in education by empowering girls with access to schooling, resources, and support networks.',
        image: illustration2,
        content: `Our efforts focus on addressing socio-cultural norms and economic challenges that hinder girls' access to education. Through advocacy campaigns, girls' mentorship programs, and community engagement, we strive to create inclusive learning environments where girls can thrive academically and realize their full potential.`,
      },
      {
        id: 3,
        title: 'Community Transformation through Education',
        description: 'Education is the cornerstone of community transformation. Our NGO works tirelessly to enhance educational opportunities and promote lifelong learning among all members of the community.',
        image: illustration3,
        content: 'We collaborate with local schools, governments, and stakeholders to implement innovative educational initiatives, including adult literacy programs, vocational training, and digital literacy courses. By equipping individuals with the knowledge and skills they need to succeed, we empower communities to overcome socio-economic challenges and build a brighter future together.',
      },
      {
        id: 4,
        title: 'Expanding Access to Education',
        description: 'Our mission is to expand access to education for marginalized communities, including refugees, displaced persons, and children living in remote areas with limited resources.',
        image: illustration3,
        content: 'We establish temporary learning centers in refugee camps, provide mobile classrooms for nomadic communities, and offer distance learning programs for students in isolated regions. By bringing education to those who need it most, we strive to break the cycle of poverty and create pathways to a better life for all.',
      },
      {
        id: 5,
        title: 'Promoting Lifelong Learning',
        description: ` Learning doesn't end in the classroom. Our NGO promotes lifelong learning by providing educational opportunities for people of all ages, from early childhood to adulthood.` ,
        image: illustration1,
        content: 'We organize community libraries, adult education classes, and skill-building workshops to foster a culture of continuous learning and personal development. By encouraging curiosity, creativity, and critical thinking skills, we empower individuals to adapt to change, pursue their passions, and contribute meaningfully to society.',
      },
      {
        id: 6,
        title: 'Harnessing Technology for Education',
        description: 'In the digital age, access to technology is essential for educational advancement. Our NGO harnesses the power of technology to expand access to quality education and bridge the digital divide.',
        image: illustration2,
        content: 'We provide computer labs, internet access, and digital literacy training to schools and communities in underserved areas. By leveraging technology tools and resources, we empower students and educators to enhance learning outcomes, cultivate 21st-century skills, and participate fully in the global knowledge economy.',
      },
      {
        id: 7,
        title: 'Building Educational Infrastructure',
        description: 'Infrastructure plays a critical role in supporting quality education. Our NGO invests in building and renovating schools, classrooms, and educational facilities to create safe, conducive learning environments for all students.',
        image: illustration2,
        content: 'We partner with local communities, governments, and donors to construct school buildings, install sanitation facilities, and provide learning materials and equipment. By improving educational infrastructure, we ensure that every child has the opportunity to receive a quality education and unlock their full potential.',
      },
      {
        id: 8,
        title: 'Empowering Teachers',
        description: 'Teachers are the heart of the education system. Our NGO empowers teachers with training, professional development opportunities, and support networks to enhance their effectiveness and impact in the classroom.',
        image: illustration2,
        content: 'We offer teacher training workshops, mentoring programs, and online resources to equip educators with the knowledge, skills, and tools they need to inspire and engage their students. By investing in teacher capacity-building, we strengthen the foundation of the education system and ensure that every child receives a high-quality education.',
      },
      // Add more stories of change as needed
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
      Infrastructure Stories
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
      <Link to="/infrastructure">
            <button className="bg-gray-500 text-white px-4 py-2 rounded-md">
              Close and Go Back to Infrastructure
            </button>
          </Link>
          </div>

      {/* Modal for detailed story description */}
      <Modal isOpen={isModalOpen} onRequestClose={closeModal} style={modalStyles} contentLabel="Story Modal">
        {selectedStory && (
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
        )}
      </Modal>
    </div>
  );
};

export default InfrastructureStories;