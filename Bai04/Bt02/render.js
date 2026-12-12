const products = require("./data");

// Chống chèn mã HTML từ chuỗi người dùng nhập
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => n.toLocaleString("vi-VN") + " đ";

const nav = [
  { path: "/", label: "Trang chủ" },
  { path: "/products", label: "Sản phẩm" },
  { path: "/search", label: "Tìm kiếm" },
  { path: "/filter", label: "Lọc theo giá" }
];

function layout({ title, active, body }) {
  const links = nav
    .map((n) => `<li><a href="${n.path}"${n.path === active ? ' aria-current="page"' : ""}>${n.label}</a></li>`)
    .join("");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Kệ linh kiện</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Be+Vietnam+Pro:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>
<a class="skip" href="#main">Bỏ qua điều hướng</a>
<header class="top">
  <a class="brand" href="/">Kệ linh kiện</a>
  <nav aria-label="Menu chính"><ul>${links}</ul></nav>
</header>
<main id="main" class="bench">
${body}
</main>
</body>
</html>`;
}

const tag = (p) => `<li class="tag">
  <a href="/products/${esc(p.id)}">
    <span class="code">${esc(p.id)}</span>
    <strong class="name">${esc(p.name)}</strong>
    <span class="cat">${esc(p.category)}</span>
    <span class="price">${money(p.price)}</span>
  </a>
</li>`;

const tagList = (items) => `<ul class="shelf">${items.map(tag).join("\n")}</ul>`;

const searchForm = (value = "") => `<form class="finder" action="/search" method="get">
  <label for="name">Tên sản phẩm</label>
  <div class="row"><input id="name" name="name" type="search" value="${esc(value)}" placeholder="Ví dụ: cảm biến, esp32" autocomplete="off"><button type="submit">Tìm kiếm</button></div>
</form>`;

const filterForm = (value = "") => `<form class="finder" action="/filter" method="get">
  <label for="maxPrice">Giá tối đa (đồng)</label>
  <div class="row"><input id="maxPrice" name="maxPrice" type="number" min="0" step="1000" value="${esc(value)}" placeholder="Ví dụ: 50000"><button type="submit">Lọc</button></div>
</form>`;

const home = () => {
  const cats = [...new Set(products.map((p) => p.category))]
    .map((c) => `${esc(c)} (${products.filter((p) => p.category === c).length})`)
    .join(", ");
  return layout({
    title: "Trang chủ",
    active: "/",
    body: `<section class="intro">
  <h1>Kệ linh kiện</h1>
  <p class="lead">Tra cứu ${products.length} linh kiện điện tử theo mã, tên và giá. Mỗi món có một thẻ treo riêng, bấm vào thẻ để xem chi tiết.</p>
  <p class="meta">Danh mục: ${cats}.</p>
</section>
<section class="panels">
  <div class="panel"><h2>Tìm theo tên</h2>${searchForm()}</div>
  <div class="panel"><h2>Lọc theo giá</h2>${filterForm()}</div>
</section>
<p><a class="btn" href="/products">Xem tất cả sản phẩm</a></p>`
  });
};

const list = () =>
  layout({
    title: "Sản phẩm",
    active: "/products",
    body: `<h1>Tất cả sản phẩm</h1>
<p class="lead">${products.length} sản phẩm trên kệ.</p>
${tagList(products)}`
  });

const detail = (p) => {
  const related = products.filter((x) => x.category === p.category && x.id !== p.id);
  return layout({
    title: p.name,
    active: "/products",
    body: `<p class="back"><a href="/products">&larr; Tất cả sản phẩm</a></p>
<article class="detail">
  <div class="bigtag">
    <span class="code">${esc(p.id)}</span>
    <span class="price">${money(p.price)}</span>
  </div>
  <div class="info">
    <h1>${esc(p.name)}</h1>
    <dl>
      <div><dt>Mã sản phẩm</dt><dd>${esc(p.id)}</dd></div>
      <div><dt>Danh mục</dt><dd>${esc(p.category)}</dd></div>
      <div><dt>Giá</dt><dd>${money(p.price)}</dd></div>
    </dl>
    <p>${esc(p.desc)}</p>
  </div>
</article>
${related.length ? `<h2 class="sub">Cùng danh mục ${esc(p.category)}</h2>${tagList(related)}` : ""}`
  });
};

const search = (name, results) =>
  layout({
    title: "Tìm kiếm",
    active: "/search",
    body: `<h1>Tìm kiếm</h1>
${searchForm(name)}
${
  results === null
    ? `<p class="hint">Nhập tên sản phẩm rồi bấm Tìm kiếm. Không cần gõ dấu tiếng Việt.</p>`
    : results.length === 0
    ? `<p class="empty">Không tìm thấy sản phẩm nào có tên chứa &ldquo;${esc(name)}&rdquo;. Hãy thử từ khóa ngắn hơn.</p>`
    : `<p class="lead">Tìm thấy ${results.length} sản phẩm có tên chứa &ldquo;${esc(name)}&rdquo;.</p>${tagList(results)}`
}`
  });

const filter = (raw, results, error) =>
  layout({
    title: "Lọc theo giá",
    active: "/filter",
    body: `<h1>Lọc theo giá</h1>
${filterForm(raw)}
${
  error
    ? `<p class="empty">${esc(error)}</p>`
    : results === null
    ? `<p class="hint">Nhập mức giá tối đa để xem các sản phẩm không vượt quá mức đó.</p>`
    : results.length === 0
    ? `<p class="empty">Không có sản phẩm nào có giá từ ${money(Number(raw))} trở xuống.</p>`
    : `<p class="lead">${results.length} sản phẩm có giá từ ${money(Number(raw))} trở xuống, xếp từ rẻ đến đắt.</p>${tagList(results)}`
}`
  });

const productNotFound = (id) =>
  layout({
    title: "Không tìm thấy sản phẩm",
    active: "/products",
    body: `<section class="missing">
  <p class="big">404</p>
  <h1>Không tìm thấy sản phẩm</h1>
  <p>Không có sản phẩm nào mang mã <code>${esc(id)}</code>. Mã hợp lệ có dạng LK01 đến LK${products.length}.</p>
  <p><a class="btn" href="/products">Xem tất cả sản phẩm</a></p>
</section>`
  });

const pageNotFound = (url) =>
  layout({
    title: "Lỗi 404",
    active: "",
    body: `<section class="missing">
  <p class="big">404</p>
  <h1>Không có trang này</h1>
  <p>Đường dẫn <code>${esc(url)}</code> không tồn tại.</p>
  <p><a class="btn" href="/">Về trang chủ</a></p>
</section>`
  });

module.exports = { home, list, detail, search, filter, productNotFound, pageNotFound };