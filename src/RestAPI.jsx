import React, { useEffect, useState } from "react";
import Header from "./Komponen/header";
import DataPribadi from "./Komponen/dataPribadi";
import Pendidikan from "./Komponen/riwayat_pendidikan";
import Skills from "./Komponen/skills";
import Footer from "./Komponen/footer";

const RestAPI = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  if (!profile)
    return (
      <p className="text-center mt-10 text-gray-500 animate-pulse">
        Loading CV...
      </p>
    );

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#f4f4f4] via-[#e9e9e9] to-[#dcdcdc] py-10 px-4 font-sans">
      <div className="w-full max-w-3xl bg-white border border-[#ddd] shadow-xl rounded-2xl p-10 text-center">
        <Header name={profile.name} photo={profile.photo} />
        <div className="border-t border-gray-300 my-8"></div>
        <DataPribadi personal={profile.personal} />
        <Pendidikan education={profile.education} />
        <Skills skills={profile.skills} />
        <Footer name={profile.name} />
      </div>
    </div>
  );
};

export default RestAPI;