import React from "react";

const Header = ({ name, photo }) => {
  return (
    <div className="text-center mb-10">
      <img
        src={`/${photo}`}
        alt={name}
        className="w-44 h-56 object-cover rounded-xl border-4 border-[#c8c8c8] shadow-md mx-auto mb-6"
      />
      <h1 className="text-4xl font-bold text-[#1f2937] tracking-wide uppercase">
        {name}
      </h1>
      <p className="text-[#4b5563] text-lg font-medium mt-2 tracking-widest">
        Curriculum Vitae 
      </p>
    </div>
  );
};

export default Header;