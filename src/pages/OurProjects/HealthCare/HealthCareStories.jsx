import React from 'react';
import { useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import illustration1 from '../../../assets/images/Hero1.jpg';
import illustration2 from '../../../assets/images/Hero2.jpg';
import illustration3 from '../../../assets/images/Hero6.jpg';
import Modal from 'react-modal';


const HealthCareStories = ({ openModal }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStory, setSelectedStory] = useState(null); 
    const healthcareStoriesOfChange = [
      {
        id: 1,
        title: 'Empowering Young Minds in Healthcare',
        description: 'This initiative focuses on empowering young minds to pursue careers in healthcare. Through mentorship programs and educational opportunities, we aim to inspire the next generation of healthcare professionals.',
        image: illustration1,
        content: 'Our program provides young individuals with access to workshops, internships, and skill-building sessions in various healthcare fields. By nurturing their passion and providing them with the necessary resources, we strive to create a future where healthcare is accessible to all.',
      },
      {
        id: 2,
        title: 'Breaking Barriers: Girls\' Health Education',
        description: 'Breaking societal barriers, this initiative concentrates on providing comprehensive health education to girls. By addressing taboos and promoting awareness, we empower girls to make informed decisions about their health and well-being.',
        image: illustration2,
        content: 'Our workshops cover topics such as reproductive health, hygiene practices, and mental well-being, tailored to the specific needs and challenges faced by girls. By breaking the silence surrounding these issues, we pave the way for healthier and more empowered communities.',
      },
      {
        id: 3,
        title: 'Community Transformation through Healthcare Education',
        description: 'This initiative focuses on transforming communities by providing essential healthcare education. Through workshops, outreach programs, and community partnerships, we empower individuals to take charge of their health and lead healthier lives.',
        image: illustration3,
        content: 'Our educational initiatives cover a wide range of topics, including disease prevention, nutrition, and hygiene practices. By engaging community members and equipping them with knowledge and skills, we aim to foster a culture of health and well-being within each community.',
      },
      {
        id: 4,
        title: 'Improving Healthcare Access in Underserved Communities',
        description: 'Addressing the critical need for healthcare access, this initiative works to bridge the gap in underserved communities. Through mobile clinics, health screenings, and awareness campaigns, we strive to ensure that everyone has access to quality healthcare services.',
        image: illustration3,
        content: 'Our efforts focus on bringing healthcare services directly to those in need, ensuring that no one is left behind due to barriers such as distance or affordability. By reaching out to underserved communities, we aim to improve health outcomes and promote equity in healthcare access.',
      },
      {
        id: 5,
        title: 'Healthcare Outreach: Reaching Remote Areas',
        description: 'This initiative is dedicated to reaching remote and isolated areas with essential healthcare services. Through mobile clinics, telemedicine, and community health workers, we strive to ensure that even the most remote communities have access to healthcare.',
        image: illustration1,
        content: 'Our team travels to remote areas, providing medical consultations, vaccinations, and health education sessions. By bridging the gap between isolated communities and healthcare services, we aim to improve health outcomes and promote well-being for all.',
      },
      {
        id: 6,
        title: 'Mental Health Awareness and Support',
        description: 'This initiative focuses on raising awareness about mental health issues and providing support to those in need. Through counseling services, support groups, and educational campaigns, we strive to reduce stigma and promote mental well-being.',
        image: illustration2,
        content: 'Our programs offer a safe space for individuals to seek support and access resources for mental health care. By fostering open conversations and providing holistic support, we aim to empower individuals to prioritize their mental health and seek help when needed.',
      },
      {
        id: 7,
        title: 'Preventive Healthcare: Promoting Wellness',
        description: 'This initiative emphasizes the importance of preventive healthcare measures in promoting overall wellness. Through screenings, vaccinations, and health education programs, we aim to prevent diseases and improve health outcomes.',
        image: illustration2,
        content: 'Our initiatives focus on educating communities about preventive measures such as vaccinations, regular screenings, and healthy lifestyle choices. By empowering individuals to take proactive steps towards their health, we strive to reduce the burden of preventable diseases.',
      },
      {
        id: 8,
        title: 'Empowering Communities for Health Advocacy',
        description: 'This initiative empowers communities to become advocates for their own health and well-being. Through training programs, community-led initiatives, and advocacy campaigns, we support communities in addressing their healthcare needs.',
        image: illustration2,
        content: 'We work closely with community leaders and organizations to build capacity and mobilize resources for health advocacy. By empowering communities to voice their concerns and drive change, we aim to create sustainable improvements in healthcare access and quality.',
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
      HealthCare stories of change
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
      <Link to="/healthCare">
            <button className="bg-gray-500 text-white px-4 py-2 rounded-md">
              Close and Go Back to Health Care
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

export default HealthCareStories;