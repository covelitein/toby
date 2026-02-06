import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terminalLines } from "../../data/mock";

const TerminalWidget = () => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentLineIndex >= terminalLines.length) {
      // Reset after showing all lines
      const resetTimer = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }

    const typingTimer = setTimeout(() => {
      setDisplayedLines((prev) => [...prev.slice(-4), terminalLines[currentLineIndex]]);
      setCurrentLineIndex((prev) => prev + 1);
    }, 2000);

    return () => clearTimeout(typingTimer);
  }, [currentLineIndex]);

  const getLineColor = (line) => {
    if (line.includes("[SUCCESS]") || line.includes("[PASS]") || line.includes("[OK]")) {
      return "text-green-500";
    }
    if (line.includes("[SECURE]") || line.includes("[INFO]")) {
      return "text-cyan-400";
    }
    if (line.startsWith("$")) {
      return "text-red-500";
    }
    return "text-gray-300";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="relative w-full max-w-lg"
    >
      {/* Terminal Window */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-lg overflow-hidden shadow-2xl shadow-red-900/10">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#111111] border-b border-[#1a1a1a]">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-3 text-xs text-gray-500 font-mono">terminal — zsh</span>
        </div>

        {/* Terminal Body */}
        <div className="p-4 font-mono text-sm min-h-[180px] relative">
          {/* Scanlines overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.03) 1px, rgba(255,255,255,0.03) 2px)",
            }}
          />

          <AnimatePresence mode="popLayout">
            {displayedLines.map((line, index) => (
              <motion.div
                key={`${line}-${index}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`${getLineColor(line)} mb-1 leading-relaxed`}
              >
                {line}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Blinking cursor */}
          <div className="flex items-center mt-2">
            <span className="text-red-500 mr-2">$</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
              className="w-2 h-4 bg-red-500"
            />
          </div>
        </div>
      </div>

      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-red-900/20 via-transparent to-red-900/20 rounded-lg blur-xl -z-10" />
    </motion.div>
  );
};

export default TerminalWidget;
