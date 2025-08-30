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

const eventsData = [
  {
    id: 1,
    title: 'Annual Fundraising Gala',
    description: 'Join us for an unforgettable evening of philanthropy and celebration at our Annual Fundraising Gala!',
    content: 'Naabans Foundation cordially invites you to our Annual Fundraising Gala, a spectacular event dedicated to raising funds for our education and healthcare initiatives. Guests will enjoy a gourmet dinner, live entertainment, and inspiring speeches highlighting the impact of our work in communities around the world. Don’t miss this opportunity to make a difference and support our mission of transforming lives through education and healthcare!',
    date: '2023-01-01',
    image: Hero1,
  },
  {
    id: 2,
    title: 'Community Health Fair',
    description: 'Join us at our Community Health Fair for free health screenings, wellness activities, and valuable health resources!',
    content: 'Naabans Foundation invites you to our Community Health Fair, an interactive event dedicated to promoting health and well-being in the community. Attendees will have access to free health screenings, wellness workshops, fitness demonstrations, and valuable resources on preventive care and healthy living. Join us for a fun-filled day of learning, empowerment, and community engagement!',
    date: '2023-01-02',
    image: home3,
  },
  {
    id: 3,
    title: 'Education Summit 2023',
    description: 'Be part of the conversation at our Education Summit 2023, where leaders and experts gather to discuss innovations in education!',
    content: 'Naabans Foundation presents the Education Summit 2023, a premier gathering of educators, policymakers, and thought leaders dedicated to advancing education excellence and equity. Join us for insightful panel discussions, keynote presentations, and interactive workshops exploring innovative approaches to education, technology integration, and student success. Together, we can shape the future of education and empower every learner to thrive!',
    date: '2023-01-03',
    image: home2,
  },
  {
    id: 4,
    title: 'Volunteer Appreciation Day',
    description: 'Join us as we celebrate and honor our dedicated volunteers for their invaluable contributions!',
    content: 'Naabans Foundation invites you to Volunteer Appreciation Day, a special event dedicated to celebrating and honoring our dedicated volunteers for their invaluable contributions to our mission. Join us for a day of gratitude, recognition, and camaraderie as we express our heartfelt thanks to the individuals who selflessly give their time, talent, and energy to make a positive impact in the lives of others. Together, we can achieve more and create lasting change!',
    date: '2023-01-04',
    image: home4,
  },
  // Add more events as needed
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



const EventsCard = ({ events }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };


  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg mb-4">
      <img src={events.image} alt={events.title} className="w-full h-40 object-cover" />
      <div className="px-6 py-4">
        <div className='flex'>
        <div className="font-bold text-xl mb-2 ">{events.title}
        </div>
        <div className=" text-xl mb-2 ml-9">{events.date}
        </div>
        </div>
        <p className="text-gray-700 text-base">{events.description}</p>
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
            src={events.image}
            alt={events.title}
            className="w-2/5 h-32 object-cover mb-4 rounded-md" // Adjust the image size as needed
          />
          <div className="ml-4">
            <h2 className="text-2xl font-semibold mb-2">{events.title}</h2>
            <p>Date: {events.date}</p>
            <p>{events.content}</p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// Import necessary libraries and components

const EventAndWorkshop = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [filteredEvents, setFilteredEvents] = useState(eventsData);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  const handleFilterClick = () => {
    if (selectedDate) {
      const filtered = eventsData.filter((events) => events.date === selectedDate);
      setFilteredEvents(filtered);
    } else {
      setFilteredEvents(eventsData);
    }
  };

  return (
    <div className="flex">
      <div className="w-full">
        <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">Event And Workshop</h2>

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

        {/* Display filtered events */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.isArray(filteredEvents) &&
            filteredEvents.map((events) => (
              <EventsCard key={events.id} events={events} />
            ))}
        </div>
      </div>

      {/* Calendar can be removed from the layout */}
    </div>
  );
};

export default EventAndWorkshop;

