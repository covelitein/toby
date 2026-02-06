import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Button } from "../ui/button";
import { projects } from "../../data/mock";
import TiltCard from "./animations/TiltCard";

const ProjectCard = ({ project, onOpenModal, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      <TiltCard intensity={8} className="h-full">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="group relative h-full bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl overflow-hidden hover:border-red-900/50 transition-all duration-300"
        >
          {/* Animated glow effect on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={false}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-transparent to-red-900/10" />
            <motion.div
              className="absolute -inset-1 bg-red-900/5 blur-xl"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Border animation */}
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.3), transparent)`,
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: ["200% 0", "-200% 0"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />

          <div className="relative p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <motion.h3 
                className="text-xl font-bold text-white group-hover:text-red-400 transition-colors duration-300"
                whileHover={{ x: 3 }}
              >
                {project.title}
              </motion.h3>
              <div className="flex items-center gap-2">
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              {project.description}
            </p>

            {/* Value proposition with animation */}
            <motion.div 
              className="p-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg mb-4 overflow-hidden"
              whileHover={{ borderColor: "rgba(34, 197, 94, 0.3)" }}
            >
              <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">
                Impact
              </p>
              <p className="text-sm text-green-400 font-medium">{project.value}</p>
            </motion.div>

            {/* Role */}
            <div className="mb-4">
              <span className="text-xs text-red-500 font-mono">{project.role}</span>
            </div>

            {/* Tech stack with staggered hover */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.stack.map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.1)" }}
                  className="px-2 py-1 text-xs bg-[#111] border border-[#222] rounded text-gray-400 font-mono transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Metrics with counter animation */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1a1a1a]">
              {project.metrics.map((metric, metricIndex) => (
                <motion.span
                  key={metricIndex}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + metricIndex * 0.1 }}
                  className="text-xs text-gray-500 flex items-center gap-1"
                >
                  <motion.span 
                    className="w-1 h-1 bg-red-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: metricIndex * 0.3 }}
                  />
                  {metric}
                </motion.span>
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
      </TiltCard>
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
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto z-50"
          >
            <div className="bg-[#0d0d0d] border border-[#222] rounded-xl overflow-hidden shadow-2xl shadow-red-900/20">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#222]">
                <div>
                  <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-2xl font-bold text-white"
                  >
                    {project.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-red-500 font-mono text-sm mt-1"
                  >
                    {project.role}
                  </motion.p>
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                  },
                }}
                className="p-6 space-y-6"
              >
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="text-gray-300 leading-relaxed"
                >
                  {project.description}
                </motion.p>

                {/* Impact */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg"
                >
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">
                    Key Impact
                  </p>
                  <p className="text-lg text-green-400 font-medium">{project.value}</p>
                </motion.div>

                {/* Metrics */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                >
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-3">
                    Metrics
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {project.metrics.map((metric, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="px-3 py-1.5 bg-[#111] border border-[#222] rounded-lg text-sm text-gray-300"
                      >
                        {metric}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                >
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 bg-red-900/10 border border-red-900/30 rounded-lg text-sm text-red-400 font-mono"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="flex gap-3 pt-4"
                >
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      asChild
                      className="w-full bg-red-600 hover:bg-red-700 text-white"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live
                      </a>
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-[#333] text-white hover:bg-white/5"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Source Code
                      </a>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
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
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-red-500 font-mono text-sm"
            >
              03.
            </motion.span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold text-white"
            >
              Featured Projects
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block h-px bg-[#222] max-w-xs"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl"
          >
            A selection of projects that showcase my expertise in mobile and fullstack
            development.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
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
