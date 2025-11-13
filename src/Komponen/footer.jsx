import React from "react";

const Footer = ({ name }) => {
  return (
    <div className="text-center text-[#777] text-xs mt-10 border-t border-[#ccc] pt-4 italic">
      © {new Date().getFullYear()} {name}. All Rights Reserved.
    </div>
  );
};

export default Footer;