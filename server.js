
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ملفات الواجهة الموجودة في المجلد الرئيسي
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/app.js", (req, res) => {
  res.sendFile(path.join(__dirname, "app.js"));
});

app.get("/banner.jpg", (req, res) => {
  res.sendFile(path.join(__dirname, "banner.jpg"));
});

// واجهة تجريبية فقط، لا تتحقق من شهادات CASNOS الحقيقية
app.get("/api/verify", (req, res) => {
  res.status(503).json({
    verified: false,
    message: "Service de démonstration indépendant. Aucune vérification officielle disponible."
  });
});

app.listen(PORT, () => {
  console.log(`CASNOS-VERIF running on port ${PORT}`);
});
