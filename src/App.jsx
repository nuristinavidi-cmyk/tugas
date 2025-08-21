import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Bio Data Vidi</h1>
      <div className="content">
        <div className="info">
          <p><strong>Nama</strong> : Vidila Nuristina</p>
          <p><strong>Absen</strong> : 34</p>
          <p><strong>Jurusan</strong> : RPL</p>
          <p><strong>Umur</strong> : 17</p>
          <p><strong>Lagu Kesukaan</strong> : Kangen</p>
          <p><strong>Alamat</strong> : Perum Asrikaton Indah</p>
        </div>
        <div className="photo">
          <img src="/vidii2.jpeg" alt="Foto Vidi" />
        </div>
      </div>

      {/* Bagian Skill */}
      <div className="skills">
        <h2>Skill Saya</h2>
        <ul>
          <li>💻 HTML, CSS, JavaScript</li>
          <li>⚛️ React JS</li>
          <li>🖌️ Desain Canva</li>
          <li>📸 Fotografi</li>
        </ul>
      </div>

      <div className="sosmed">
        <a href="https://www.instagram.com/secc.vdyl4/profilecard/?igsh=N3J6bm9sbnFzNzNo" target="_blank">INSTAGRAM</a>
        <a href="https://www.tiktok.com/@.vdyy0?_t=ZS-8yaiIjEdxpv&_r=1" target="_blank">TIKTOK</a>
        <a href="/vidi2.html">Halaman Selanjutnya</a>
      </div>
    </div>
  );
}

export default App;
