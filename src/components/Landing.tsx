import React from "react";
import { PROFILE } from "../constants/profile";

const Landing: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="text-center">
        <div className="mb-6 sm:mb-8">
          <img
            alt="Profile Picture"
            src="/profile-image.jpg"
            className="rounded-full mx-auto border-4 border-gray-700 shadow-lg w-32 h-32 sm:w-36 sm:h-36"
          />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
          {PROFILE.name}
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8">
          {PROFILE.title}
        </p>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base px-4">
          {PROFILE.description}
        </p>
      </div>
    </section>
  );
};

export default Landing;
