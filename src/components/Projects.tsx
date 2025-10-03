import React from "react";
import { PROFILE, Project } from "../constants/profile";

const projects: Project[] = PROFILE.projects;

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="aspect-video bg-gray-700 relative">
                {project.image}
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 font-medium text-sm sm:text-base"
                    >
                      View Project →
                    </a>
                  )}
                  {project.androidUrl && (
                    <a
                      href={project.androidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 font-medium text-sm sm:text-base ml-4"
                    >
                      Android →
                    </a>
                  )}
                  {project.iosUrl && (
                    <a
                      href={project.iosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 font-medium text-sm sm:text-base ml-4"
                    >
                      iOS →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
