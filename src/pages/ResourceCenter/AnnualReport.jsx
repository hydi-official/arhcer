import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import Hero1 from '../../assets/images/Hero1.jpg';
import home5 from '../../assets/images/Hero12.jpeg';
import PDF1 from '../../assets/PDF/How to Become a Straight-A Student_ The Unconventional Strategies Real College Students Use to Score High While Studying Less ( PDFDrive ) (3).pdf';

const AnnualReport = () => {
  // Sample data for each year
  const annualReports = [
    {
      year: 2022,
      summary: 'A brief summary of the foundation\'s activities in 2022.',
      achievements: [
        'Achievement 1 in 2022',
        'Achievement 2 in 2023',
        'Achievement 3 in 2024',
      ],
      pdfLink: PDF1, // Add the PDF link here
      image: Hero1,
    },
    {
      year: 2023,
      summary: 'A brief summary of the foundation\'s activities in 2023.',
      achievements: [
        'Achievement 1 in 2023',
        'Achievement 2 in 2023',
        'Achievement 3 in 2023',
      ],
      pdfLink: PDF1, // Add the PDF link here
      image: home5,
    },
    // Add more years with corresponding data...
  ];

  // State to track the selected year
  const [selectedYear, setSelectedYear] = useState(null);

  // Function to handle year selection
  const handleYearChange = (year) => {
    setSelectedYear(year);
  };

  return (
    <div className="p-8">
 <h2 className="text-4xl mb-5 font-semibold text-blue-500 animate_animated animatefadeIn animate_delay-1s shadow-md">
      Annual Report
    </h2>
      {/* Year filter dropdown */}
      <div className="mb-4">
        <label htmlFor="yearFilter" className="mr-2">
          Select Year:
        </label>
        <select
          id="yearFilter"
          onChange={(e) => handleYearChange(e.target.value)}
          value={selectedYear || ''}
        >
          <option value="">All Years</option>
          {annualReports.map((report) => (
            <option key={report.year} value={report.year}>
              {report.year}
            </option>
          ))}
        </select>
      </div>

      {/* Display annual reports based on the selected year */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {annualReports.map((report, index) => (
          <div
            key={index}
            className={`mb-8 ${selectedYear &&
              report.year !== parseInt(selectedYear)
              ? 'hidden'
              : ''}`}
          >
            <Link to={report.pdfLink} target="_blank" download>
              {/* Use target="_blank" to open the link in a new tab and download to prompt for download */}
              <div className="max-w-md mx-auto bg-white rounded-md overflow-hidden shadow-md">
                <img src={report.image} alt={`Year ${report.year} Image`} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h2 className="text-2xl font-bold mb-2">{`Year ${report.year}`}</h2>
                  <p className="text-gray-600 mb-4">{report.summary}</p>
                  <ul className="list-disc pl-6 mb-4">
                    {report.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnualReport;
