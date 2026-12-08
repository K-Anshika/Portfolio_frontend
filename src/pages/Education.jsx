import React from "react";

export function Education({ theme }) {
  const degrees = [
    // {
    //   title: "Master of Computer Applications (MCA)",
    //   cgpa: "CGPA: 8.99",
    //   institution: "Shri Ramswaroop Memorial University, Lucknow",
    //   period: "2024 - 2026",
    //   highlights: "Data Structures, DBMS, Operating Systems, Computer Networks, Python & System Design"
    // },
    {
      title: "Bachelor of Science (CS & Mathematics)",
      cgpa: "CGPA: 7.2",
      institution: "National Post Graduate College, Lucknow",
      period: "2021 - 2024",
      highlights: "Computer Science Fundamentals, Algorithms, Mathematics & Database Systems"
    }
  ];

  return (
    <section className="space-y-8">
      <div className="border-b border-gray-700/60 pb-3 text-right">
        <span className={`text-xs uppercase tracking-widest ${theme.accent} ${theme.fontMono}`}>
          {/* // Academic Background */}
        </span>
        <h2 className={`text-2xl sm:text-3xl font-bold ${theme.fontHeading} mt-1`}>
          Education
        </h2>
      </div>

      {/* [MODIFIED] Hanging Staggered Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {degrees.map((edu, idx) => (
          <div
            key={idx}
            className={`${theme.surface} p-6 rounded-2xl border ${theme.border} space-y-3
              transition-all duration-500 ease-out animate-hide-cover
              hover:scale-[1.03] ${theme.glow}
              ${idx === 1 ? "md:mt-8" : ""}`}
          >
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className={`font-bold text-base sm:text-lg ${theme.fontHeading}`}>
                {edu.title}
              </h3>
              <span className={`text-xs ${theme.badge} px-2.5 py-1 rounded-full font-bold border`}>
                {edu.cgpa}
              </span>
              </div>
            <p className={`text-sm font-medium ${theme.accent}`}>
              {edu.institution}
            </p>
            <p className={`text-xs ${theme.textSecondary} leading-relaxed`}>
              {edu.highlights}
            </p>
            <p className={`text-xs ${theme.textSecondary} ${theme.fontMono} pt-1`}>
              {edu.period}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}