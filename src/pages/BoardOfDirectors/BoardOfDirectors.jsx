import React, { useState } from 'react';
import Modal from 'react-modal';
import {BsArrowRight} from 'react-icons/bs';
import generalmanagerImage from '../../assets/images/generalmanager.jpg';
import executivedirectorImage from '../../assets/images/Queenie.jpg';
import ProjectManager from '../../assets/images/ProjectManager.png';
import BoardDirector from '../../assets/images/BoardDirector.png';
import BoardChairman from '../../assets/images/BoardChairman.jpg';


const BoardOfDirectors = ({ children }) => {

  const [showSubMenu, setShowSubMenu] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);


  const openModal = (profile) => {
    setSelectedProfile(profile);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProfile(null);
    setIsModalOpen(false);
  };

  const profiles = [
    {
      id: 1,
      name: 'Mrs Joan Folson Agyare',
      role: 'General Manager',
      description:
        `Mrs Joan Folson Agyare currently works as the General Manager of Regimanuel Gray Estate Management Company, where she is responsible for the sterling management of Ghana's first high-end managed estate. Prior to that, she worked as Head of Administration for the Softtribe and was also the General Manager of Regimanuel Limited in charge of the company's  catering, imports, and mining interests. This was after her return to Ghana after a 17-year stay in the UK where she worked with various establishments in accounting and administration roles. She has recently been appointed as the Africa Director of Offgrid Installer,  a UK company that provides solar power for homes and entire communities, worldwide. She holds a degree in B. Sc Business Administration from the School of Administration,  University of Ghana,  Legon and a postgraduate diploma in Facilities Management.  She has one daughter and a set of adopted twins.`,
      image: generalmanagerImage,
    },
    {
      id: 2,
      name: 'Nana Abena Asomakyere',
      role: 'Executive Director',
      description:
        `Nana Abenaa Asomakyere Maawere Hemaa of the vibrant Oboadakaa community within the Suhum traditional area. She is known in private life as Florence Wilson. Beyond her royal responsibilities, Nana is a dynamic and accomplished fashion designer with a passion for blending traditional aesthetics with modern styles.
        As the proud owner of Yahans Fashion Design Company in Accra, Nana Asomakyere has established herself as a trailblazer in the fashion industry. Her talent, innovation, and dedication have propelled Yahans Fashion Design to become a reputable brand, attracting a diverse clientele both locally and internationally. Specializing in both male and female designs, Florence's creations reflect a harmonious fusion of cultural richness and contemporary flair.
        Nana is not just a successful entrepreneur; she is deeply rooted in her community as the Maawere Hemaa. Her commitment to cultural preservation and community development is evident in her efforts to empower local artisans, promote traditional leadership skills, empower women and foster a sense of pride in the rich heritage of the Oboadakaa community and its environs.
        In her role as the Executive Director of Naabans Foundation, Nana extends her passion for community upliftment to a broader scale. Her vision for the foundation is to create meaningful impact through initiatives that support education, healthcare, and cultural preservation. Nana Asomakyere envisions a future where the foundation serves as a catalyst for positive change, leaving a lasting legacy for generations to come.
        Nana is very lovely, affable, approachable, very humble, Unassuming, soft-spoken person and a deep thinker. Always ready to attend to everybody. These qualities present a positive energy around her that draw people closer to her. Nana is truly an amazing personality  
        `,
      image: executivedirectorImage,
    },

      {
      id: 3,
      name: 'MR Samuel K. Allotey ',
      role: 'Project Manager ',
      description:
        `Mr. Allotey is an Agricultural professional and business enthusiast who worked for over 25 years in the agricultural and rural development space providing agricultural value chain training and leadership to agribusiness practitioners in Ghana and especially in the Eastern region. Was a Director of Agriculture in charge of extension services, served on Regional 
        AIDS committee member in Eastern Region at the Regional coordinating council, was a Deputy Coordinator of the Research and Extension Farmer Linkage Committee responsible for addressing agribusiness challenges through research, was a member of the Eastern Regional National Board for Small Scale Industries monitoring committee that ensures the development and growth of small-scale industries in the Eastern Region. 
        Mr. Allotey was also a managing Director of Ceedordor Publishing and general merchant who managed the publishing and supply of educational books to over 400 senior high schools in Ghana.
        Mr. Allotey also consulted for Envi Agro Limited that provide services to Ghana COCOBOAD and offer training services to other Agro-based industry players. He also serves as a board member of Pentecost Social Servies (PENTSOS) the social services wing of the Church of Pentecost
        I have built the capacities of over four hundred extension officers in the region in extension delivery techniques to reach out to farmers with agricultural technologies that improved their income and livelihood and facilitated the training of over five thousand farmers as a regional Extension officer from 2006 to 2021
        Through research extension planning session Taro which nearly got extinct has been restored and is in the market today
        I hold a master of philosophy in Agricultural administration from the University Ghana and BSc Hon in Agricultural extension from the University of Cape Coast.
        My competency is the area of group dynamics, conflict management, group formation and farmer-based organization development, financial literacy and management, project management, value chain analysis, agricultural technology transfer, research coordination strategies, team building skills and audio visual and communication skills, Climate smart agriculture, food safety and good agricultural practices. Networking and lobbying skills and alternative livelihood strategies.
 `,
      image: ProjectManager,
    },

    {
      id: 4,
      name: 'Samuel Amoah Amponsah',
      role: 'Board Director ',
      description:
        `Samuel Amoah Amponsah holds a B. Sc. Environmental Design and Post Graduate Diploma in Architecture from the
        University of Science and Technology (UST).
        He has over twenty-seven (27) years’ experience as an architect who has worked on projects from Inception through
        contract administration and commissioning with specialty in Retail/Commercial Interiors, Healthcare Infrastructure,
        Airfield Infrastructure and space planning.
        He is proficient in the use of computer programmes such as Microsoft Office, MS Project, Archicad, Autocad, Revit
        Adobe Illustratorand corel draw.
        He is the Executive Director of Archeng Professionals, a EPC plus Finance company from 2004 to date where he has
        undertaken projects: Health SPA, Holy Trinity Medical Centre, Sogakope, Vota Region. Ghana The Expansion and
        Renovation of Ofori Panin Fie, Kyebi, Eastern Region. The Methodist Headquarters (Wesley Tower), Ambassadorial
        Enclave, Ridge, Accra. Osagyefuo Model Schools Project, Akyem Abuakwa State, Eastern Region. Housing and
        commercial infrastructure development for Caxito, Bengo Province, Angola.
        He worked with Universal Hospitals Group (2013 to 2021) administering a whole Turnkey Construction of health
        infrastructure projects: Diagnostic and Imaging Centre, NASCOB, Monrovia, Liberia. 75 - Bed Hospital for the BOG in
        Cantonments Accra, 30-Bed Infectious Disease Treatment Centre, Sawua, Ashanti Region and and two (2) 100 - Bed
        Hospitals for Obuasi, Ashanti Region, and Anyinam, Eastern Region. Expansion and Retooling of Obuasi Government
        Hospital, Ashanti Region and Enyiresi in the Atiwa District, Eastern Region.
        He worked with Prodesign Limited 1998 to 2004 an affiliate of the Ad Vantage Group of Companies as a Senior
        Architect and Project Manager with additional responsibilities as acting Managing Director which involved the day
        to day administration of the company where he managed projects for The Remodelling and Expansion of offices for
        Guineess Ghana Ltd, Accra, Boeing West Africa, Premier Towers Accra, Ghana. Head Office for Guiness Ghana Ltd,
        Marketing Office foe Unilever Ghana Ltd, Tema, Ghana. IMF Offices, Accra, Ghana, GCNET, Premier Towers, Accra,
        Crown Agents, Premier Towers, Accra, Research International and Lowe Lintas, Ad Vantage House, Osu Accra and
        many more.
        He has also worked with renowned architectural firms like Nickson and Borys as an intern from 1991-1996 and
        partners, Intecbuild as Assistant Architect from 1997- 1998 and Design Team as Architect from 2001-2006.
        He is a member of the Ghana Institute of Architects(GIA) (Registration No. 624), Design and Build Institute of America
        (Registration No. 1372) and International Interior Designers Association.
        He is a founding and Board member of CTK Flight Academy the only Indigenous Flying Training School in Ghana (2011
        to present).
        He is a member of the Mfantsipim Old Boys Association 86’ Year group and also a representative for his year group
        on the highest body, National Council of MOBA.
        He is member of the Rotary Club of Accra Ring Road Central of District 9104 where he has served as Past President
        (2006 -2007) and several roles as Director and Chairman of various club committees.
 `,
      image: BoardDirector,
    },


    {
      id: 5,
      name: ' Albert Kofi Arhin',
      role: 'Board Chairman ',
      description:
        `Albert Kofi Arhin is the national Coordinator of the Coalition of Domestic Election Observers (CODEO), an Accra-based independent and non-partisan network of civil 
        society groups, faith-based organizations and professional bodies which observe Ghanaian elections. Arhin coordinates all of CODEO’s election observation activities
         across Ghana and facilitates public engagements with stakeholders in the field of elections. Prior to joining CODEO, Arhin was the director of Election, Registrations
          and Demarcation at the Electoral Commission of Ghana, the official independent body responsible for public elections. Arhin has also worked with and advised the United 
          Nations Electoral Commission of Lesotho, the Electoral Commission of Malawi, and the electoral Commission of Namibia.
 `,
      image: BoardChairman,
    },


    // Add more profiles as needed
  ];

  const modalStyles = {
    content: {
      width: '80%', // Adjust width for large screens
      maxWidth: '480px', // Set maximum width for smaller screens
      margin: 'auto', // Center the modal horizontally
      maxHeight: '80%', // Adjust maximum height for mobile
      overflowY: 'auto', // Enable scrolling if content overflows vertically
      borderRadius: '8px', // Add rounded corners
      padding: '20px', // Add padding around the content
    },
    overlay: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adjust overlay color and opacity
    },
  };
  

  


  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto flex flex-col ">
        <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">
          Board of Directors
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile) => (
            <div key={profile.id}>
              <div
                className="bg-white p-5 rounded-md shadow-md cursor-pointer hover:shadow-lg transition duration-300"
                onClick={() => openModal(profile)}
              >
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="w-full h-[400px] object-cover mb-4 rounded-md"
                />
                <h3 className="text-lg font-semibold mb-2">{profile.name}</h3>
                <p className="text-gray-600">{profile.role}</p>
              </div>
            </div>
          ))}
        </div>

  {/* Modal for Profiles */}
<Modal isOpen={isModalOpen} onRequestClose={closeModal} style={modalStyles}>
  {selectedProfile && (
    <>
      <div className="flex flex-col items-center">
        <img
          src={selectedProfile.image}
          alt={selectedProfile.name}
          className="w-full object-contain mb-4 rounded-md"
          style={{ maxWidth: '100%', maxHeight: '50vh' }} // Adjust image size for mobile
        />
        <h2 className="text-lg font-semibold mb-2 text-center">{selectedProfile.name}</h2>
        <p className="text-sm text-center px-4" style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>{selectedProfile.description}</p>
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md"
          onClick={closeModal}
        >
          Close
        </button>
      </div>
    </>
  )}
</Modal>


      </div>
    </section>
  );
};

export default BoardOfDirectors;
