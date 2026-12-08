import React, { useState } from "react";

export function Projects({ theme }) {
  const [activeTab, setActiveTab] = useState("all");

  const projects = [
    {
      id: 1,
      badge: "Featured Full-Stack",
      category: "fullstack",
      categoryLabel: "MERN Stack",
      title: "FinTrackify — Personal Expense Tracker",
      description:
        "A full-stack personal expense tracking platform enabling real-time expense categorization, UPI QR redirection, role-based dashboards, and interactive budget analytics.",
      bullets: [
        "Built responsive dashboards & recurring expense modules with React & Tailwind CSS.",
        "Integrated Node.js/Express REST APIs, MongoDB schemas, and automated email alerts."
      ],
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
    },
    {
      id: 2,
      badge: "Internship Project",
      category: "frontend",
      categoryLabel: "Frontend Dev",
      title: "Interactive Web Suite",
      description:
        "Collection of responsive web applications including dynamic To-Do managers, and certification verification portals.",
      bullets: [
        "Architected reusable React components using Hooks (useState, useEffect).",
        "Applied LocalStorage caching for seamless offline persistence."
      ],
      tags: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"]
    },
    {
      id: 3,
      badge: "E-Commerce Full-Stack",
      category: "fullstack",
      categoryLabel: "MERN Stack",
      title: "Shopify — E-Commerce Web Application",
      description:
        "A full-featured MERN stack e-commerce platform supporting product browsing, category filtering, dynamic shopping cart management, secure authentication, and order checkout.",
      bullets: [
        "Built responsive product catalogs, cart state management, and order summary views using React.js and Tailwind CSS.",
        "Developed RESTful APIs with Node.js, Express.js, and MongoDB for product inventory, user auth, and order persistence."
      ],
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "REST APIs"]
    }
  ];

  const filtered = projects.filter(
    (p) => activeTab === "all" || p.category === activeTab
  );

  return (
    <section className="space-y-8">
      {/* Header + Filter Controls */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 border-b border-gray-700/60 pb-4">
        <div>
          <h2 className={`text-2xl sm:text-3xl font-bold ${theme.fontHeading} mt-1`}>
            Featured Work
          </h2>
        </div>

        {/* Simple Tab Filter Buttons */}
        <div className={`flex ${theme.surface} p-1 rounded-xl border ${theme.border} text-xs self-start sm:self-auto`}>
          {["all", "fullstack", "frontend"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg capitalize transition-all duration-300 cursor-pointer ${
                activeTab === tab
                  ? `${theme.accentBg} font-bold shadow`
                  : theme.textSecondary
              }`}
            >
              {tab === "fullstack" ? "Full Stack" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* [MODIFIED] Creative Alternating Left / Right / Hanging Card Alignment */}
      <div className="space-y-8">
        {filtered.map((project, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={project.id}
              className={`group relative overflow-hidden ${theme.surface} p-6 sm:p-8 rounded-2xl border ${theme.border}
                w-full lg:w-[88%] ${isEven ? "lg:mr-auto lg:border-l-4" : "lg:ml-auto lg:border-r-4"}
                transition-all duration-500 ease-out animate-hide-cover
                hover:scale-[1.02] ${theme.glow}`}
            >
              {/* Hide & Cover Sweep Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <span className={`text-xs ${theme.badge} px-3 py-1 rounded-full font-bold border`}>
                  {project.badge}
                </span>
                <span className={`text-xs ${theme.textSecondary} ${theme.fontMono}`}>
                  {project.categoryLabel}
                </span>
              </div>

              <h3 className={`text-xl sm:text-2xl font-bold ${theme.fontHeading} mb-2`}>
                {project.title}
              </h3>

              <p className={`text-sm sm:text-base ${theme.textSecondary} mb-4 leading-relaxed`}>
                {project.description}
              </p>

              <ul className={`text-xs sm:text-sm ${theme.textSecondary} space-y-1.5 list-disc list-inside mb-5`}>
                {project.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs ${theme.bg} border ${theme.border} px-3 py-1 rounded-md font-medium`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}