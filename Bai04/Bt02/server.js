const express = require("express");
const path = require("path");
const products = require("./data");
const view = require("./render");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

// Bỏ dấu tiếng Việt và chuyển về chữ thường để tìm kiếm không phân biệt dấu
const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();

// Trang chủ
app.get("/", (req, res) => res.send(view.home()));

// Danh sách sản phẩm
app.get("/products", (req, res) => res.send(view.list()));

// Chi tiết sản phẩm theo mã, ví dụ /products/LK01
app.get("/products/:id", (req, res) => {
  const id = req.params.id.toLowerCase();
  const product = products.find((p) => p.id.toLowerCase() === id);
  if (!product) {
    return res.status(404).send(view.productNotFound(req.params.id));
  }
  res.send(view.detail(product));
});

// Tìm kiếm theo tên, ví dụ /search?name=cam bien
app.get("/search", (req, res) => {
  const name = typeof req.query.name === "string" ? req.query.name.trim() : "";
  if (name === "") {
    return res.send(view.search("", null));
  }
  const key = normalize(name);
  const results = products.filter((p) => normalize(p.name).includes(key));
  res.send(view.search(name, results));
});

// Lọc theo giá, ví dụ /filter?maxPrice=50000
app.get("/filter", (req, res) => {
  const raw = typeof req.query.maxPrice === "string" ? req.query.maxPrice.trim() : "";
  if (raw === "") {
    return res.send(view.filter("", null, null));
  }
  const max = Number(raw);
  if (!Number.isFinite(max) || max < 0) {
    return res.status(400).send(view.filter(raw, null, "Giá tối đa phải là một số không âm, ví dụ 50000."));
  }
  const results = products.filter((p) => p.price <= max).sort((a, b) => a.price - b.price);
  res.send(view.filter(raw, results, null));
});

// Đường dẫn không tồn tại -> 404
app.use((req, res) => {
  res.status(404).send(view.pageNotFound(req.originalUrl));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Lỗi máy chủ.");
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});