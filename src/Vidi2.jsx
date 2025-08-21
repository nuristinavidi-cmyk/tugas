import "./App.css";
<html lang="id">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Nada yang Bercerita</title>
    <link rel="stylesheet" href="stylee.css" />
</head>
<body>
    <div class="container">
        <h1>Nada yang Bercerita</h1>
        <div class="lagu-photo-container">
            <div class="lagu">
                <h2>Lagu Kangen</h2>
                <audio controls>
                    <source src="dewa-19-kangen.mp3" type="audio/mpeg" />
                </audio>
            </div>
            <div class="photo-lagu">
                <img src="pidi9.jpeg" alt="Foto Vidi" />
            </div>
        </div>

        <div class="cerita">
            <h2>Cerita Saya Dengan Lagu Ini</h2>
            <p>
                Lagu "Kangen" punya makna yang dalam buat aku setiap kali dengerin, 
                perasaan rindu sama seseorang langsung muncul, entah itu sahabat, 
                keluarga, atau masa lalu. Liriknya bikin hati tersentuh dan bawa 
                kenangan lama kembali. Buat aku, lagu ini kayak cara diam-diam buat 
                menyampaikan rindu yang belum sempat diungkapkan.
            </p>
        </div>

        <div class="back">
            <a href="/vidi2.html">Halaman Selanjutnya</a>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
function Vidi2() {
  return (
    <div>
      <h1>Halaman Kedua</h1>
      <p>Selamat datang di halaman kedua, Vidi!</p>
      <a href="/">← Kembali ke Halaman Awal</a>
    </div>
  );
}

export default Vidi2;

