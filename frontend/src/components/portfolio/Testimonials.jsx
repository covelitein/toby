import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "../../data/mock";

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-24 bg-[#080808]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-900/[0.02] to-transparent" />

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
            <span className="text-red-500 font-mono text-sm">06.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Testimonials</h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
          <p className="text-gray-400 max-w-2xl">
            What colleagues and clients say about working with me.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-6 hover:border-red-900/30 transition-colors"
            >
              {/* Quote icon */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
                <Quote className="w-4 h-4 text-white" />
              </div>

              {/* Quote text */}
              <blockquote className="mt-4 mb-6">
                <p className="text-gray-300 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#1a1a1a]">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
