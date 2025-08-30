//import React from 'react';
import Home from '../pages/Home';
import OurProjects from '../pages/OurProjects/OurProjects';
import Contact from '../pages/Contact';
import {Routes, Route} from 'react-router-dom';
import ResourceCenter from '../pages/ResourceCenter/ResourceCenter';
import SupportAndPartnership from '../pages/SupportAndPartnership/SupportAndPartnership';
import Education from '../pages/OurProjects/Education/Education';
import AllStories from '../pages/OurProjects/Education/AllStories';
import Infrastructure from '../pages/OurProjects/Infrastrcture/Infrastructure';
import InfrastructureStories from '../pages/OurProjects/Infrastrcture/InfrastructureStories';
import HealthCare from '../pages/OurProjects/HealthCare/HealthCare';
import HealthCareStories from '../pages/OurProjects/HealthCare/HealthCareStories';
import EconomicDevelopment from '../pages/OurProjects/EconomicDevelopment/EconomicDevelopment';
import EconomicDevelopmentStories from '../pages/OurProjects/EconomicDevelopment/EconomicDevelopmentStories';
import News from '../pages/ResourceCenter/News';
import EventAndWorkshop from '../pages/ResourceCenter/EventAndWorkshop';
import AnnualReport from '../pages/ResourceCenter/AnnualReport';
import IndividualSupport from '../pages/SupportAndPartnership/IndividualSupport';
import Search from '../components/Search Page/Search';
import Donate from '../pages/SupportAndPartnership/Donate';
import VolunteerAndInternship from '../pages/SupportAndPartnership/VolunteerAndInternship';
import BoardOfDirectors from '../pages/BoardOfDirectors/BoardOfDirectors';
import About from '../components/About/About';



const Routers = () => {
    return(
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/supportAndPartnership" element={<SupportAndPartnership/>}/> 
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/ourprojects" element={<OurProjects/>}/>
            <Route path="/resourcecenter" element={<ResourceCenter/>}/>
            <Route path="/education" element={<Education/>}/>
            <Route path="/all-stories" element={<AllStories/>}/>
            <Route path="/infrastructure" element={<Infrastructure/>}/>
            <Route path="/infrastructure-stories" element={<InfrastructureStories/>}/>
            <Route path="/healthCare" element={<HealthCare/>}/>
            <Route path="/healthcare-stories" element={<HealthCareStories/>}/>
            <Route path="/economicDevelopment" element={<EconomicDevelopment/>}/>
            <Route path="/economicdevelopment-stories" element={<EconomicDevelopmentStories/>}/>
            <Route path="/news" element={<News/>}/>
            <Route path="/eventsAndWorkShop" element={<EventAndWorkshop/>}/>
            <Route path="/annualReport" element={<AnnualReport/>}/>
            <Route path="/individualsupport" element={<IndividualSupport/>}/>
            <Route path="/search" element={<Search/>}/>
            <Route path="/donate" element={<Donate/>}/>
            <Route path="/volunteer-and-internship" element={<VolunteerAndInternship/>}/>
            <Route path="/board-of-directors" element={<BoardOfDirectors/>}/>
            <Route path="/about" element={<About/>}/>


      


         
        </Routes>
    );
};

export default Routers;