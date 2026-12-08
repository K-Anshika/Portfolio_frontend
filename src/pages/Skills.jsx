import React, { useState } from "react";

// [MODIFIED] Updated Technical Skills with all requested technologies & online Devicon CDN image links
const TECHNICAL_SKILLS = [
  {
    name: "HTML5",
    category: "FRONTEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    category: "FRONTEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript (ES6+)",
    category: "FRONTEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "Tailwind CSS",
    category: "STYLING",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "React.js",
    category: "FRONTEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "Node.js",
    category: "BACKEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    category: "BACKEND",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  },
  {
    name: "MongoDB",
    category: "DATABASE",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "REST APIs",
    category: "ARCHITECTURE",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "Python",
    category: "LANGUAGE",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
  {
    name: "Git & GitHub",
    category: "VERSION CONTROL",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    name: "Postman",
    category: "API TESTING",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  },
  {
    name: "DBMS / SQL",
    category: "DATABASE",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
];

export function Skills({ theme }) {
  // [ADDED] Interactive hide/reveal toggle for category filtering
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const categories = ["ALL", "FRONTEND", "BACKEND", "DATABASE", "TOOLS & LANGS"];

  const filteredSkills = TECHNICAL_SKILLS.filter((skill) => {
    if (selectedCategory === "ALL") return true;
    if (selectedCategory === "FRONTEND") return ["FRONTEND", "STYLING"].includes(skill.category);
    if (selectedCategory === "BACKEND") return ["BACKEND", "ARCHITECTURE"].includes(skill.category);
    if (selectedCategory === "DATABASE") return skill.category === "DATABASE";
    return ["LANGUAGE", "VERSION CONTROL", "API TESTING"].includes(skill.category);
  });

  return (
    <section className="space-y-8">
      {/* Creative Right-Aligned Hanging Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-700/60 pb-4 gap-4">
        <div>
          <h2 className={`text-2xl sm:text-3xl font-bold ${theme.fontHeading} mt-1`}>
            Technical Skills
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? theme.accentBg
                  : `${theme.surface} ${theme.textSecondary} border ${theme.border}`
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* [MODIFIED] Responsive Grid with Hanging Offset Cards & Hide-Cover Hover Overlay */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {filteredSkills.map((skill, index) => (
          <div
            key={skill.name}
            style={{ animationDelay: `${index * 60}ms` }}
            className={`group relative overflow-hidden ${theme.surface} p-5 rounded-2xl border ${theme.border} 
              flex flex-col items-center text-center space-y-3
              transition-all duration-500 ease-out animate-hide-cover
              hover:-translate-y-2 hover:scale-105 ${theme.glow}
              ${index % 2 === 1 ? "md:translate-y-3" : ""}`}
          >
            {/* Hide & Cover Sliding Accent Curtain on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 via-transparent to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />

            {/* Online Skill Icon */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl bg-white/10 p-2.5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              <img
                src={skill.img}
                alt={skill.name}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <span className={`text-[10px] tracking-wider ${theme.accent} ${theme.fontMono} font-bold block`}>
                {skill.category}
              </span>
              <h3 className="font-bold text-sm sm:text-base mt-0.5">
                {skill.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}