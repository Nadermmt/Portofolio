import React from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { PROFILE } from "../constants/profile";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 px-4 border-t border-gray-800">
      <div className="max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <p className="text-gray-300">
            Interested in working together? Let's have a conversation.
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-300">
            <FaMapMarkerAlt className="w-5 h-5" />
            <span>{PROFILE.contact.location}</span>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={`mailto:${PROFILE.contact.email}`} className="btn-primary">
              <FaEnvelope className="w-5 h-5" />
              Get in Touch
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                  clipRule="evenodd"
                />
                <path
                  fillRule="evenodd"
                  d="M8 11a1 1 0 100 2h4a1 1 0 100-2H8zm0-4a1 1 0 100 2h4a1 1 0 100-2H8z"
                  clipRule="evenodd"
                />
              </svg>
              View Resume
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a
              href={
                PROFILE.socialLinks.find((l) => l.name === "GitHub")?.url || "#"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaGithub className="w-6 h-6" />
            </a>
            <a
              href={
                PROFILE.socialLinks.find((l) => l.name === "LinkedIn")?.url ||
                "#"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaLinkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
