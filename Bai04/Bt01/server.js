const express = require("express");
const path = require("path");
const view = require("./render");

const app = express();
const PORT = process.env.PORT || 3000;

// Cho phép truy cập file tĩnh trong thư mục public (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Các route theo yêu cầu
app.get("/", (req, res) => res.send(view.home()));
app.get("/about", (req, res) => res.send(view.about()));
app.get("/skills", (req, res) => res.send(view.skills()));
app.get("/hobbies", (req, res) => res.send(view.hobbies()));
app.get("/contact", (req, res) => res.send(view.contact()));

// Đường dẫn không khớp route nào -> HTTP 404
// Phải đặt SAU TẤT CẢ các route ở trên
app.use((req, res) => {
  res.status(404).send(view.notFound(req.originalUrl));
});

// Lỗi không mong muốn -> HTTP 500
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Lỗi máy chủ.");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});