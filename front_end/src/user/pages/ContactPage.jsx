import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const ContactPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Contact Velora
        </h1>
        <p className="text-lg">
          We’re here to help you. Reach out anytime.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* Left Side */}
        <div>
          <h2 className="text-3xl font-bold mb-8">
            Get In Touch
          </h2>

          <div className="space-y-6">

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-gray-600">
                  support@velora.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p className="text-gray-600">
                  +91 9876543210
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Address</h3>
                <p className="text-gray-600">
                  Bhubaneswar, Odisha, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaClock className="text-indigo-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">
                  Working Hours
                </h3>
                <p className="text-gray-600">
                  Mon - Sat: 9 AM - 7 PM
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side Contact Form */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">
            Send us a Message
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg outline-none focus:border-indigo-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg outline-none focus:border-indigo-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border p-3 rounded-lg outline-none focus:border-indigo-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border p-3 rounded-lg outline-none focus:border-indigo-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white shadow rounded-xl overflow-hidden">
          <iframe
            title="map"
            className="w-full h-96"
            src="https://www.google.com/maps?q=Bhubaneswar,Odisha&output=embed"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;