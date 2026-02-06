import React from "react";
import { motion } from "framer-motion";
import { caseStudies } from "../../data/mock";

const CaseStudies = () => {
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
            <span className="text-red-500 font-mono text-sm">05.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Case Studies</h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
          <p className="text-gray-400 max-w-2xl">
            Deep dives into challenging problems I've solved.
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl overflow-hidden hover:border-red-900/30 transition-colors"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#1a1a1a]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-red-500 bg-red-900/20 px-2 py-1 rounded">
                    Case Study #{index + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                  {study.title}
                </h3>
              </div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Problem & Constraints */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        The Problem
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.problem}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        Constraints
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.constraints}
                    </p>
                  </div>
                </div>

                {/* Approach & Result */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                        Approach
                      </h4>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {study.approach}
                    </p>
                  </div>

                  <div className="p-4 bg-green-900/10 border border-green-900/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <h4 className="text-sm font-mono text-green-400 uppercase tracking-wider">
                        Result
                      </h4>
                    </div>
                    <p className="text-green-300 leading-relaxed text-sm">
                      {study.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
