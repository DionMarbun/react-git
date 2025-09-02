import React from "react";
import "./App.css";

function App() {
  return (
    <div className="birthday-container">
      <h1 className="title">Happy Birthday</h1>

      <div className="photos">
        <div className="polaroid rotate-left">
          <img src="/images/gambar_1.jpg" alt="Foto 1" />
        </div>
        <div className="polaroid rotate-right">
          <img src="/images/gambar_2.jpg" alt="Foto 2" />
        </div>
        <div className="polaroid rotate-left">
          <img src="/images/gambar_3.jpg" alt="Foto 3" />
        </div>
      </div>

      <p className="message">
        Semoga hari ini penuh kebahagiaan 🎉<br />
        dan semua impianmu tercapai ✨
      </p>

      <button className="wish-button" onClick={() => alert("🎂 Selamat Ulang Tahun! 🎂")}>
        Klik untuk ucapan 🎁
      </button>
    </div>
  );
}

export default App;
