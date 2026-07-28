const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Halaman Utama
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Website Pertamaku</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #667eea, #764ba2);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
        }
        .card {
          background: white;
          padding: 40px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          max-width: 400px;
        }
        h1 { color: #667eea; }
        p { color: #555; }
        .badge {
          background: #667eea;
          color: white;
          padding: 8px 20px;
          border-radius: 20px;
          display: inline-block;
          margin-top: 15px;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🎉 Halo Dunia!</h1>
        <p>Website Node.js pertama saya berhasil online!</p>
        <p>Dibuat menggunakan <strong>Node.js + Express</strong></p>
        <div class="badge">✅ Deploy Sukses di Vercel</div>
      </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server berjalan di port ${port}`);
});