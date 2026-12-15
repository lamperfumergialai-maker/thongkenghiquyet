const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Thay link Web App của Google Apps Script vào đây (hoặc cấu hình biến môi trường trên Render)
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbwJ1mSlkZHUMzv6Xmo-0ekkM_jvae6xPBN1iPHdzvRQg3HP6zo-rgNlYcm17RumKUM/exec";

// Chuyển hướng trang chủ mặc định về trang đăng nhập
app.get('/', (req, res) => {
  res.redirect('/login.html');
});

// API Đăng nhập
app.post('/api/login', async (req, res) => {
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', ...req.body })
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi kết nối máy chủ Google Sheets" });
  }
});

// API Lưu dữ liệu (1 dòng hoặc nhiều Đội)
app.post('/api/update', async (req, res) => {
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update', ...req.body })
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: "Lỗi khi lưu dữ liệu" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server đang chạy tại cổng ${PORT}`));
