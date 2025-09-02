import React from "react";
import "../App.jsx";

export default function BirthdayCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e4e2dd] p-6">
      <div className="relative max-w-lg w-full">
        {/* Tulisan Happy Birthday */}
        <h1 className="text-4xl font-bold text-[#ab5135] mb-8 text-center font-[cursive]">
          Happy Birthday
        </h1>

        {/* Foto 1 - kiri atas */}
        <div className="absolute -top-10 -left-10 rotate-[-6deg]">
          <div className="bg-white shadow-lg p-2 w-40">
            <img
              src="/images/gambar_1.jpg"
              alt="Foto 1"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>

        {/* Foto 2 - kanan tengah */}
        <div className="absolute top-32 -right-12 rotate-[6deg]">
          <div className="bg-white shadow-lg p-2 w-44">
            <img
              src="/images/gambar_2.jpg"
              alt="Foto 2"
              className="w-full h-52 object-cover"
            />
          </div>
        </div>

        {/* Foto 3 - kiri bawah */}
        <div className="absolute bottom-0 -left-12 rotate-[-4deg]">
          <div className="bg-white shadow-lg p-2 w-48">
            <img
              src="/images/gambar_3.jpg"
              alt="Foto 3"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>

        {/* Tulisan love dan pesan */}
        <div className="text-center mt-64">
          <h2 className="text-2xl text-[#ab5135] italic mb-4">Love</h2>
          <p className="text-[#ab5135] text-sm leading-relaxed">
            Semoga hari ini dipenuhi dengan kebahagiaan, senyum, dan cinta. 
            Terima kasih telah menjadi bagian istimewa dalam hidupku. 
            Happy Birthday! 🎉
          </p>
        </div>
      </div>
    </div>
  );
}
