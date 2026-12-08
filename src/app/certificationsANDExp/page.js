"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const items = [
  {
    id: "cert-1",
    category: "EDUCATION & CREDENTIALS",
    title: "B.Sc. in Informatics Engineering",
    subtitle:
      "Artificial Intelligence Specialization — Latakia University (formerly Tishreen University)",
    summary:
      "Graduated with a specialized degree in Informatics Engineering and Artificial Intelligence, building strong foundations in machine learning algorithms, natural language processing, and intelligent software systems.",
    highlights: [
      "Engineered applied NLP pipelines for text classification, translation, and generation",
      "Built analytical problem-solving skills across algorithms and data structures",
    ],
  },
  {
    id: "exp-1",
    category: "EXPERIENCE",
    title: "Full-Stack Web Developer",
    subtitle: "Complete Web Application Engineering",
    summary:
      "Experienced in building complete, scalable web applications from end to end, connecting responsive interfaces with structured backend logic and reliable data storage.",
    highlights: [
      "Developed multi-page web apps and dashboards with Next.js, React, and Tailwind CSS",
      "Built clean REST APIs, authentication flows, and role-based access control",
    ],
  },
  {
    id: "exp-2",
    category: "BACKEND & DATABASES",
    title: "Database Architecture & Systems",
    subtitle: "Relational Modeling, MySQL & Prisma ORM",
    summary:
      "Designing normalized relational database schemas and transactional backend systems tailored for real-world business operations and data integrity.",
    highlights: [
      "Structured normalized tables with clear relationships and auditability",
      "Implemented multi-branch inventory tracking and stock movement workflows",
    ],
  },
  {
    id: "exp-3",
    category: "FRONTEND & UI/UX",
    title: "Modern Frontend & Interface Craft",
    subtitle: "Clean Architecture, Motion & SVG UI",
    summary:
      "Crafting calm, high-readability dark interfaces with subtle motion, responsive layouts, and maintainable component structure.",
    highlights: [
      "Focused on eye-friendly contrast, clear typography, and intuitive UX",
      "Used vector SVG icons and modular components across web applications",
    ],
  },
];

export default function AboutPage() {
  const [draggedId, setDraggedId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(items[0]);
  const [isOverDropzone, setIsOverDropzone] = useState(false);

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!isOverDropzone) {
      setIsOverDropzone(true);
    }
  };

  const handleDragLeave = () => {
    setIsOverDropzone(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOverDropzone(false);
    const id = e.dataTransfer.getData("text/plain") || draggedId;
    const found = items.find((item) => item.id === id);
    if (found) {
      setSelectedItem(found);
    }
    setDraggedId(null);
  };

  return (
    <main
      dir="ltr"
      className="relative min-h-screen bg-neutral-950 text-gray-200 pt-24 pb-12 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
        style={{
          backgroundImage: "url('/image/bg.jpg')",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-400/90 font-semibold mb-2">
            CERTIFICATES & EXPERIENCE
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Credentials & Engineering Journey
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {items.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              const isDragging = draggedId === item.id;

              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  onDragEnd={() => {
                    setDraggedId(null);
                    setIsOverDropzone(false);
                  }}
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedItem(item);
                    }
                  }}
                  className={`group relative rounded-2xl border p-6 backdrop-blur-md cursor-grab active:cursor-grabbing transition-all duration-200 shadow-md ${
                    isSelected
                      ? "border-cyan-400/60 bg-neutral-900/95"
                      : "border-white/10 bg-neutral-900/80 hover:border-cyan-400/35 hover:bg-neutral-900/90 hover:-translate-y-0.5"
                  } ${isDragging ? "opacity-50 scale-[0.98]" : ""}`}
                >
                  <div
                    style={{ opacity: 1, zIndex: 1300 }}
                    className="relative space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wider text-cyan-400/90 uppercase">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-cyan-300/80 font-medium">
                      {item.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-2 flex items-center gap-1.5 text-[11px] text-gray-400 group-hover:text-cyan-300/90 transition-colors">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                        />
                      </svg>
                      <span>Drag to right box</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <label
              htmlFor="drop-viewer"
              className="text-sm font-semibold tracking-wide text-cyan-300/90 mb-2.5 select-none"
            >
              Drag to view text
            </label>

            <div
              id="drop-viewer"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative overflow-hidden min-h-[340px] rounded-2xl border p-7 backdrop-blur-md transition-all duration-200 shadow-lg flex flex-col justify-between ${
                isOverDropzone
                  ? "border-cyan-400/70 scale-[1.01]"
                  : "border-white/10 bg-neutral-900/85"
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
                style={{
                  backgroundImage: "url('/image/skills1.jpg')",
                }}
              />
              <div
                className={`pointer-events-none absolute inset-0 transition-colors duration-200 ${
                  isOverDropzone ? "bg-neutral-950/70" : "bg-neutral-950/80"
                }`}
              />

              {selectedItem ? (
                <motion.div
                  key={selectedItem.id}
                  initial={{ opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  style={{ opacity: 1, zIndex: 1300 }}
                  className="relative space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-xs font-semibold tracking-wider text-cyan-400/90 uppercase">
                      {selectedItem.category}
                    </span>
                    {selectedItem.period && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-950/80 text-gray-300 border border-white/10">
                        {selectedItem.period}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                      {selectedItem.title}
                    </h2>
                    <p className="text-sm text-cyan-300/85 font-medium mt-1">
                      {selectedItem.subtitle}
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-gray-200">
                    {selectedItem.summary}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {selectedItem.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-gray-300"
                      >
                        <svg
                          className="w-4 h-4 text-cyan-400/90 shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <div
                  style={{ opacity: 1, zIndex: 1300 }}
                  className="relative h-full flex items-center justify-center text-center text-gray-400 text-sm"
                >
                  Drag any card here to view its enlarged text.
                </div>
              )}

              <div
                style={{ opacity: 1, zIndex: 1300 }}
                className="relative mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400"
              >
                <span>
                  {isOverDropzone
                    ? "Release to display card"
                    : "Drop a card from the left to zoom in"}
                </span>
                <span className="text-cyan-400/90 font-medium">Active View</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}