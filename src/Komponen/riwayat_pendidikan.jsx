import React from "react";

const Pendidikan = ({ education }) => {
  return (
    <div className="bg-[#f9f9f9] border border-[#ddd] p-6 shadow-sm mb-8 rounded-xl">
      <h3 className="text-xl font-semibold text-[#1f2937] border-b border-[#ccc] pb-2 mb-4 uppercase tracking-wide">
        Riwayat Pendidikan
      </h3>
      <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
        {education.map((edu, index) => (
          <li key={index} className="border-b border-[#e0e0e0] pb-2 last:border-none">
            <strong className="text-[#111]">{edu.institusi}</strong>{" "}
            {edu.jurusan && <span>— {edu.jurusan}</span>}{" "}
            <span className="text-gray-500 italic">({edu.tahun})</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Pendidikan;