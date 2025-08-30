import React from 'react';
import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';

const About = () => {
  return (
    <section className='bg-gray-50' >
      <div className="container">
        {/* About Us Title and Brief Info */}
        <div className="text-center mb-10">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif ">
            Welcome to Naabans Foundation
          </h1>
          <p className="text-lg text-gray-700">
            Committed to empowering underprivileged communities and creating a brighter future for all.
          </p>
        </div>

       
        <div className="container mx-auto flex flex-col lg:flex-row items-center">
        {/* Main About Image (Full Width) */}
        <div className="w-full lg:w-1/2 mb-8 lg:mb-0 ourproject__section">
          {/* <img src={Hero10} alt="About Main" className="rounded-lg shadow-md" /> */}
        </div>

       

        {/* About Content */}
        <div className="w-full ml-[100px] lg:w-1/2 bg-gray-50">
          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
            Mission
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          Empowering underprivileged communities through innovative projects, sustainable initiatives, and advocacy to foster social, economic, and environmental progress.          
          </p>

          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
            Vision
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          Cresting communities where every individual has access to essential resources, quality education, and opportunities for sustainable development.        
          </p>

          <h2 className="text-3xl lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
            Goal
          </h2>
          <p className="text-base lg:text-lg mb-4 lg:mb-6">
          To serve in communities where  the vulnerable, disadvantage individuals 
          and communities have access to essential resources, quality education, and
           opportunities  to transform lives for sustainable development.       
          </p>
        
         {/* Board of Directors Section */}
      <section className="bg-gray-100 py-2">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 font-serif ">Meet Our Board of Directors</h2>
          <p className="text-lg text-gray-700 mb-6">
            Learn more about the individuals guiding our foundation towards success.
          </p>
          <Link to="/board-of-directors">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
              Explore Board of Directors
              <BsArrowRight className="inline-block ml-2" />
            </button>
          </Link>
        </div>
      </section>
        </div>
      </div>
          

          {/* Aims and Objectives */}
       
      <div className="container">
  <div className="flex flex-col lg:flex-row mt-10 bg-gray-50">
    {/* Aims and Objectives */}
    <div className="w-full lg:w-1/2 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-0 xl:w-[670px]">
      <h2 className="text-1xl font-serif  sm:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight text-center sm:text-left">
        Aims and Objectives of the Organization:
      </h2>

      <ul className="pl-4 text-lg sm:text-xl lg:text-2xl xl:text-3xl mt-4">
        <li className="text__para">1. Promote access to quality education and vocational training.</li>
        <li className="text__para">2. Improve healthcare services and enhance the overall well-being of communities.</li>
        <li className="text__para">3. Facilitate sustainable agriculture and promote food security.</li>
        <li className="text__para">4. Advocate for human rights, social justice, and equality.</li>
        <li className="text__para">5. Support environmental conservation and the adoption of eco-friendly practices.</li>
        <li className="text__para">6. Foster entrepreneurship and economic empowerment.</li>
        <li className="text__para">7. Collaborate with other organizations to achieve common goals.</li>
        <li className="text__para">8. Conduct research, create awareness, and provide capacity building programs.</li>
      </ul>
    </div>

    {/* Providing the Best Medical Services */}
    <div className="w-full lg:w-1/2 mt-5 lg:mt-0 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-0">
      <h2 className="text-3xl font-serif lg:text-4xl leading-9 lg:leading-10 font-bold mb-4 lg:mb-6">
      Empowering Underprivileged Communities for a Brighter Future
      </h2>
      <p className="text-base lg:text-lg mb-4 lg:mb-6 text__para">
      At Naabans Foundation, our core mission is to foster positive changes in 
      underprivileged communities. With our comprehensive approach and unwavering dedication,
       we aim to create a future where individuals in these communities
       have the resources, education, and opportunities necessary to thrive and reach their full potential.
             </p>
      
    </div>
  </div>
</div>
        </div>
     

     
    </section>
  );
};

export default About;
