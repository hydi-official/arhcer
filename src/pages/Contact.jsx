import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send('service_c3zjgq7', 'template_tmsxw0b', formData, 'Y8uPpAz64MtqzpxV_');
      console.log('Email sent successfully');
      toast.success('Form submitted successfully!');
      setFormData({
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting form', error);
      toast.error('Error submitting form. Please try again.');
    }
  };

  return (
    <section className="bg-gray-100 py-16 flex flex-col lg:flex-row">
      <div className="container mx-auto p-4 max-w-screen-md">
        <h2 className="text-center text-2xl lg:text-3xl leading-8 lg:leading-10 font-bold mb-8">
          Contact Us
        </h2>
        <p className="mb-8 lg:mb-16 font-light text-center text-gray-600">
          Want to send feedback? Let us know.
        </p>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label htmlFor="email" className="form__label">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className="form__input mt-1"
            />
          </div>

          <div>
            <label htmlFor="subject" className="form__label">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Let us know how we can help you"
              className="form__input mt-1"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="form__label">
              Message
            </label>
            <textarea
              rows="6"
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Leave a comment....."
              className="form__input mt-1"
            />
          </div>

          <button type="submit" className="btn rounded w-full sm:w-auto">
            Submit
          </button>
        </form>
      </div>

      <div className="border rounded overflow-hidden ml-10 mt-[210px]">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.490348859363!2d-0.24296969340283267!3d5.641955885533686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf994bad8134c3%3A0x3bfad39d95f0d375!2sGreenhill%20St%2C%20Taifa!5e0!3m2!1sen!2sgh!4v1702855986016!5m2!1sen!2sgh"
          width="600"
          height="430"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* Toastify container */}
      <ToastContainer />
    </section>
  );
};

export default Contact;
