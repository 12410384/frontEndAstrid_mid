import React from "react";

const DataPribadi = ({ personal }) => {
  return (
    <div className="bg-[#f9f9f9] border border-[#ddd] p-6 shadow-sm mb-8 rounded-xl">
      <h3 className="text-xl font-semibold text-[#1f2937] border-b border-[#ccc] pb-2 mb-4 uppercase tracking-wide">
        Data Pribadi
      </h3>
      <ul className="text-gray-700 space-y-2 text-sm leading-relaxed">
        <li><strong>Alamat:</strong> {personal.alamat}</li>
        <li><strong>Email:</strong> {personal.email}</li>
        <li><strong>Telepon:</strong> {personal.telepon}</li>
        <li><strong>Tanggal Lahir:</strong> {personal.tanggal_lahir}</li>
      </ul>
    </div>
  );
};

export default DataPribadi;