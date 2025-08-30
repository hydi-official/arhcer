// NewsComponent.js
import React, { useState, useMemo } from 'react';
import Modal from 'react-modal';
import { BsArrowRight } from 'react-icons/bs';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import home4 from '../../assets/images/home4.jpg';
import home1 from '../../assets/images/home1.png';
import home2 from '../../assets/images/Hero6.jpg';
import home3 from '../../assets/images/Hero2.jpg';
import Hero1 from '../../assets/images/Hero1.jpg';

const newsData = [
  {
    id: 1,
    title: 'Launch of New Education Program',
    description: 'Naabans Foundation launches a new education program aimed at providing quality education to underprivileged children in rural areas.',
    content: 'Naabans Foundation is thrilled to announce the launch of our new education program aimed at providing quality education to underprivileged children in rural areas. This program seeks to address the educational disparities prevalent in these communities by offering comprehensive educational resources, including classroom materials, teaching aids, and teacher training workshops. Through this initiative, we aim to empower young minds and create pathways to a brighter future for generations to come.',
    date: '2023-01-01',
    image: Hero1,
  },
  {
    id: 2,
    title: 'Inauguration of Health Clinic',
    description: 'Naabans Foundation inaugurates a new health clinic in an underserved community, marking a significant milestone in our efforts to improve access to healthcare services.',
    content: 'Naabans Foundation is delighted to inaugurate a new health clinic in an underserved community, marking a significant milestone in our efforts to improve access to healthcare services. The clinic will provide essential medical care, preventive screenings, and health education programs to residents who previously lacked access to adequate healthcare facilities. Our goal is to promote health and well-being while addressing the healthcare disparities faced by marginalized populations.',
    date: '2023-01-02',
    image: home3,
  },
  {
    id: 3,
    title: 'Community Clean-up Campaign',
    description: 'Naabans Foundation organizes a successful community clean-up campaign aimed at promoting environmental sustainability and raising awareness about waste management.',
    content: 'Naabans Foundation recently organized a successful community clean-up campaign aimed at promoting environmental sustainability and raising awareness about the importance of waste management. Volunteers from the local community, along with our dedicated team members, came together to clean up public spaces, remove litter, and educate community members about proper waste disposal practices. This initiative reflects our commitment to creating cleaner, healthier environments for all.',
    date: '2023-01-03',
    image: home2,
  },
  {
    id: 4,
    title: 'Scholarship Program Expansion',
    description: 'Naabans Foundation expands its scholarship program to support more students from disadvantaged backgrounds in pursuing higher education.',
    content: 'Naabans Foundation is excited to announce the expansion of our scholarship program, which aims to support more students from disadvantaged backgrounds in pursuing higher education. Through this expansion, we will be able to provide financial assistance, mentorship, and academic support to a greater number of deserving students, empowering them to achieve their academic and career aspirations. This initiative underscores our commitment to promoting equitable access to education and fostering future leaders.',
    date: '2023-01-04',
    image: home4,
  },
  // Add more news items as needed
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



const NewsCard = ({ news }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };


  return (
   
    
    <div className="max-w-sm rounded overflow-hidden shadow-lg mb-4">
      <img src={news.image} alt={news.title} className="w-full h-40 object-cover" />
      <div className="px-6 py-4">
        <div className='flex'>
        <div className="font-bold text-xl mb-2 ">{news.title}
        </div>
        <div className=" text-xl mb-2 ml-9">{news.date}
        </div>
        </div>
        <p className="text-gray-700 text-base">{news.description}</p>
      </div>
      <div className="px-6 py-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={openModal}
        >
          Read More <BsArrowRight />
        </button>
      </div>
      <Modal isOpen={isModalOpen} onRequestClose={closeModal} style={modalStyles}>
        <div className="flex">
          <img
            src={news.image}
            alt={news.title}
            className="w-2/5 h-32 object-cover mb-4 rounded-md" // Adjust the image size as needed
          />
          <div className="ml-4">
            <h2 className="text-2xl font-semibold mb-2">{news.title}</h2>
            <p>Date: {news.date}</p>
            <p>{news.content}</p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
    
  );
};

const News = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [filteredNews, setFilteredNews] = useState(newsData);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  const handleFilterClick = () => {
    if (selectedDate) {
      const filtered = newsData.filter((news) => news.date === selectedDate);
      setFilteredNews(filtered);
    } else {
      setFilteredNews(newsData);
    }
  };

  return (
    <div className="flex">
      <div className="w-full">
        <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">News</h2>
        
        {/* Date filter UI (moved to the right) */}
        <div className="flex justify-end mb-4 mr-3">
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="px-4 py-2 border border-gray-300 rounded-md mr-2"
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
            onClick={handleFilterClick}
          >
            Filter
          </button>
        </div>

        {/* Display filtered news */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.isArray(filteredNews) &&
            filteredNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
        </div>
      </div>

      {/* Calendar can be removed from the layout */}
    </div>
  );
};

export default News;