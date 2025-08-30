import React, { useState } from 'react';
import { useSpring, animated } from 'react-spring';

const AnimatedText = ({ children }) => {
  const props = useSpring({
    opacity: 1,
    from: { opacity: 0 },
  });

  return <animated.div style={props}>{children}</animated.div>;
};

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    // Implement your search logic here
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-gradient-to-r from-blue-500 to-purple-500 text-white">
      {/* Landing Page Section */}
      <AnimatedText>
        <div className="h-screen flex flex-col justify-center items-center">
          <h1 className="text-4xl font-bold mb-4">Search</h1>
          <p className="text-lg">Find your needs here</p>
          <div className="mt-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="p-2 mr-2 border border-white text-black rounded"
              placeholder="Enter your search term"
            />
            <button
              onClick={handleSearch}
              className="bg-white text-blue-500 px-4 py-2 rounded hover:bg-blue-500 hover:text-white transition duration-300"
            >
              Search
            </button>
          </div>
        </div>
      </AnimatedText>
    </div>
  );
};

export default Search;
