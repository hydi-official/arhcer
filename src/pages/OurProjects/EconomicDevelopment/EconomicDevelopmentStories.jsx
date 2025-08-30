import React from 'react';
import { useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import illustration1 from '../../../assets/images/Hero1.jpg';
import illustration2 from '../../../assets/images/Hero2.jpg';
import illustration3 from '../../../assets/images/Hero6.jpg';
import Modal from 'react-modal';


const EconomicDevelopmentStories = ({ openModal }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStory, setSelectedStory] = useState(null); 
    const economicDevelopmentStoriesOfChange = [
      {
        id: 1,
        title: 'Empowering Economic Growth',
        description: 'This initiative focuses on empowering individuals and communities to drive economic growth. Through entrepreneurship programs, access to financial resources, and skills training, we aim to create opportunities for sustainable development and prosperity.',
        image: illustration1,
        content: 'Our programs support aspiring entrepreneurs in starting and scaling their businesses, providing them with mentorship, networking opportunities, and funding assistance. By fostering innovation and entrepreneurship, we contribute to job creation, income generation, and economic empowerment.',
      },
      {
        id: 2,
        title: 'Breaking Economic Barriers',
        description: 'Breaking economic barriers, this initiative is dedicated to promoting inclusive economic growth and reducing inequalities. By addressing systemic barriers and providing support to marginalized communities, we strive to create a more equitable and prosperous society.',
        image: illustration2,
        content: 'Our initiatives focus on providing access to financial services, vocational training, and employment opportunities for marginalized groups such as women, youth, and rural communities. By promoting economic inclusion and empowerment, we work towards building a more resilient and sustainable economy.',
      },
      {
        id: 3,
        title: 'Community Economic Transformation',
        description: 'This initiative aims to transform communities through economic development initiatives. By promoting local entrepreneurship, enhancing infrastructure, and fostering collaboration, we empower communities to thrive and prosper.',
        image: illustration3,
        content: 'Our economic development projects focus on enhancing the local economy, creating jobs, and improving livelihoods. Through investments in infrastructure, skills development, and market linkages, we support communities in unlocking their economic potential and building a brighter future.',
      },
      {
        id: 4,
        title: 'Sustainable Economic Development',
        description: 'Addressing the challenge of sustainable development, this initiative focuses on promoting economic growth that is environmentally sustainable and socially inclusive. By integrating environmental and social considerations into economic planning, we strive to create a more resilient and equitable economy.',
        image: illustration3,
        content: 'Our projects adopt a holistic approach to economic development, considering the long-term impacts on people and the planet. Through initiatives such as green entrepreneurship, sustainable agriculture, and renewable energy, we work towards building a more sustainable and prosperous future for all.',
      },
      {
        id: 5,
        title: 'Promoting Financial Inclusion',
        description: 'This initiative focuses on promoting financial inclusion and expanding access to financial services for underserved populations. By providing microfinance, financial literacy programs, and digital banking solutions, we aim to empower individuals to build assets and improve their livelihoods.',
        image: illustration1,
        content: 'Our financial inclusion initiatives target marginalized groups such as smallholder farmers, women entrepreneurs, and rural communities. By providing access to financial services and training, we enable individuals to manage risks, invest in their futures, and break the cycle of poverty.',
      },
      {
        id: 6,
        title: 'Investing in Human Capital',
        description: 'This initiative emphasizes the importance of investing in human capital as a driver of economic development. By promoting education, healthcare, and skills development, we aim to enhance productivity, foster innovation, and create opportunities for sustainable growth.',
        image: illustration2,
        content: 'Our investments in human capital focus on improving access to quality education, healthcare services, and vocational training. By equipping individuals with the knowledge and skills they need to succeed, we empower them to contribute to economic growth and build prosperous futures.',
      },
      {
        id: 7,
        title: 'Supporting Rural Development',
        description: 'This initiative is dedicated to supporting rural development and empowering rural communities to thrive. By investing in agriculture, infrastructure, and community enterprises, we aim to create economic opportunities and improve living standards in rural areas.',
        image: illustration2,
        content: 'Our rural development projects focus on enhancing agricultural productivity, building rural infrastructure, and promoting entrepreneurship. By strengthening rural economies and empowering local communities, we contribute to poverty reduction and sustainable development.',
      },
      {
        id: 8,
        title: 'Building Resilient Economies',
        description: 'This initiative focuses on building resilient economies that can withstand shocks and thrive in a rapidly changing world. By promoting diversification, innovation, and adaptive strategies, we aim to create economic systems that are robust and sustainable.',
        image: illustration2,
        content: 'Our initiatives support economic diversification, innovation ecosystems, and adaptive capacity building in communities and industries. By fostering resilience and flexibility, we enable economies to adapt to challenges, seize opportunities, and achieve long-term prosperity.',
      },
      // Add more stories of change as needed
    ];
    

  const closeModal = () => {
    setSelectedStory(null);
    setIsModalOpen(false);
  };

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
  
  return (
    <div>
    <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate__animated animate__fadeIn animate__delay-1s shadow-md">
      Economic Development stories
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
      <Link to="/economicDevelopment">
            <button className="bg-gray-500 text-white px-4 py-2 rounded-md">
              Close and Go Back to Economic Development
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

export default EconomicDevelopmentStories;