import React from "react";
import { motion } from "framer-motion";
import { caseStudies } from "../../data/mock";

const CaseStudies = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="case-studies" className="relative py-24 bg-[#0a0a0a]">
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
              05.
            </motion.span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold text-white"
            >
              Case Studies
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
            Deep dives into challenging problems I&apos;ve solved.
          </motion.p>
        </motion.div>

        {/* Case Studies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              variants={cardVariants}
              whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
              className="group bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl overflow-hidden hover:border-red-900/30 transition-all"
            >
              {/* Header */}
              <motion.div
                className="p-6 border-b border-[#1a1a1a] relative overflow-hidden"
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-red-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                <div className="relative flex items-center gap-3 mb-2">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                    className="text-xs font-mono text-red-500 bg-red-900/20 px-2 py-1 rounded"
                  >
                    Case Study #{index + 1}
                  </motion.span>
                </div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.4 }}
                  className="relative text-2xl font-bold text-white group-hover:text-red-400 transition-colors"
                >
                  {study.title}
                </motion.h3>
              </motion.div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Problem & Constraints */}
                <div className="space-y-6">
                  <motion.div
                    custom={0}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-red-500 rounded-full"
                      />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        The Problem
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.problem}
                    </p>
                  </motion.div>

                  <motion.div
                    custom={1}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                        className="w-2 h-2 bg-yellow-500 rounded-full"
                      />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        Constraints
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.constraints}
                    </p>
                  </motion.div>
                </div>

                {/* Approach & Result */}
                <div className="space-y-6">
                  <motion.div
                    custom={2}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        className="w-2 h-2 bg-blue-500 rounded-full"
                      />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        Approach
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.approach}
                    </p>
                  </motion.div>

                  <motion.div
                    custom={3}
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    className="p-4 bg-green-900/10 border border-green-900/30 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          boxShadow: [
                            "0 0 0 0 rgba(34, 197, 94, 0.4)",
                            "0 0 0 8px rgba(34, 197, 94, 0)",
                          ]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-2 h-2 bg-green-500 rounded-full"
                      />
                      <h4 className="text-sm font-mono text-green-400 uppercase tracking-wider">
                        Result
                      </h4>
                    </div>
                    <p className="text-green-300 leading-relaxed text-sm">
                      {study.result}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
