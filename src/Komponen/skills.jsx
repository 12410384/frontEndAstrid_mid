import React from "react";

const Skills = ({ skills }) => {
  return (
    <div className="bg-[#f9f9f9] border border-[#ddd] p-6 shadow-sm mb-8 rounded-xl">
      <h3 className="text-xl font-semibold text-[#1f2937] border-b border-[#ccc] pb-2 mb-4 uppercase tracking-wide">
        Keahlian / Skills
      </h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-[#1f2937] text-white px-4 py-2 text-sm rounded-md shadow-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;