import React from "react";

export function Experience({ theme }) {
  const experiences = [
    {
      role: "Web Development Intern",
      company: "Elevate Labs",
      period: "Jun 2026 - Jul 2026",
      align: "left",
      summary:
        "Designed and deployed 6 progressive web applications using modern JavaScript and React. Built interactive components with dynamic state management and integrated RESTful APIs."
    },
    {
      role: "Frontend Web Development Intern",
      company: "VaultOfCodes",
      period: "Jul 2025 - Aug 2025",
      align: "right",
      summary:
        "Developed responsive web interfaces, enhanced company pricing page modules, and improved user experience across web platforms using HTML5, CSS3, JavaScript, and React.js."
    },
    {
      role: "Graphic Design Intern",
      company: "BrainBytes",
      period: "Mar 2024 - Jun 2024",
      align: "left",
      summary:
        "Created digital promotional assets, social media graphics, thumbnails, and brand-consistent visual content using Canva."
    }
  ];

  return (
    <section className="space-y-8">
      <div className="border-b border-gray-700/60 pb-3">
        <span className={`text-xs uppercase tracking-widest ${theme.accent} ${theme.fontMono}`}>
        </span>
        <h2 className={`text-2xl sm:text-3xl font-bold ${theme.fontHeading} mt-1`}>
          Work Experience
        </h2>
      </div>

      {/* [MODIFIED] Alternating Left / Right Timeline Alignment with Hanging Connectors */}
      <div className="relative space-y-8 before:hidden md:before:block before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:bg-gray-700/60">
        {experiences.map((exp, idx) => {
          const isLeft = exp.align === "left";
          return (
            <div
              key={idx}
              className={`relative flex flex-col md:flex-row items-center ${
                isLeft ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* Center Timeline Dot */}
              <span className={`hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${theme.accentBg} ring-4 ring-gray-900 z-10`} />

              <div
                className={`w-full md:w-[46%] ${theme.surface} p-6 rounded-2xl border ${theme.border} space-y-2.5
                  transition-all duration-500 ease-out animate-hide-cover
                  hover:-translate-y-1.5 ${theme.glow}`}
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                  <h3 className={`text-base sm:text-lg font-bold ${theme.fontHeading}`}>
                    {exp.role} <span className={theme.accent}>@ {exp.company}</span>
                  </h3>
                  <span className={`text-xs ${theme.textSecondary} ${theme.fontMono} shrink-0`}>{exp.period}
                  </span>
                </div>
                <p className={`text-xs sm:text-sm ${theme.textSecondary} leading-relaxed`}>
                  {exp.summary}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}