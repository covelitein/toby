import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { projects } from "../../data/mock";

const ProjectCard = ({ project, onOpenModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl overflow-hidden hover:border-red-900/50 transition-all duration-300"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-transparent to-red-900/10" />
        <div className="absolute -inset-1 bg-red-900/5 blur-xl" />
      </div>

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Value proposition */}
        <div className="p-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg mb-4">
          <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">
            Impact
          </p>
          <p className="text-sm text-green-400 font-medium">{project.value}</p>
        </div>

        {/* Role */}
        <div className="mb-4">
          <span className="text-xs text-red-500 font-mono">{project.role}</span>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs bg-[#111] border border-[#222] rounded text-gray-400 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Metrics */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1a1a1a]">
          {project.metrics.map((metric, index) => (
            <span
              key={index}
              className="text-xs text-gray-500 flex items-center gap-1"
            >
              <span className="w-1 h-1 bg-red-500 rounded-full" />
              {metric}
            </span>
          ))}
        </div>
      </div>

      {/* Click overlay */}
      <button
        onClick={() => onOpenModal(project)}
        className="absolute inset-0 cursor-pointer"
        aria-label={`View ${project.title} details`}
      />
    </motion.div>
  );
};

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto z-50"
          >
            <div className="bg-[#0d0d0d] border border-[#222] rounded-xl overflow-hidden shadow-2xl shadow-red-900/20">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#222]">
                <div>
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  <p className="text-red-500 font-mono text-sm mt-1">{project.role}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <p className="text-gray-300 leading-relaxed">{project.description}</p>

                {/* Impact */}
                <div className="p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg">
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">
                    Key Impact
                  </p>
                  <p className="text-lg text-green-400 font-medium">{project.value}</p>
                </div>

                {/* Metrics */}
                <div>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-3">
                    Metrics
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {project.metrics.map((metric, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-[#111] border border-[#222] rounded-lg text-sm text-gray-300"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-red-900/10 border border-red-900/30 rounded-lg text-sm text-red-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    asChild
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1 border-[#333] text-white hover:bg-white/5"
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="projects" className="relative py-24 bg-[#0a0a0a]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-red-500 font-mono text-sm">03.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Featured Projects
            </h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
          <p className="text-gray-400 max-w-2xl">
            A selection of projects that showcase my expertise in mobile and fullstack
            development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        {/* Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
};

export default Projects;
