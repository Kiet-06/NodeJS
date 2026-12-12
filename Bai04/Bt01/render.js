const d = require("./data");

const pages = [
  { path: "/", label: "Trang bìa" },
  { path: "/about", label: "Giới thiệu" },
  { path: "/skills", label: "Kỹ năng" },
  { path: "/hobbies", label: "Sở thích" },
  { path: "/contact", label: "Liên hệ" }
];

// Dòng mã MRZ của hộ chiếu, mỗi dòng đủ 44 ký tự
const pad = (t) => t.padEnd(44, "<").slice(0, 44);
const esc = (t) => t.replace(/</g, "&lt;");
const mrz = () =>
  `<p class="mrz" aria-hidden="true">${esc(pad("P<VNM" + d.mrzName))}<br>${esc(pad("ANHKIET<2<VNM0000000<M" + d.issued + "<<<<"))}</p>`;

function layout({ title, active, body }) {
  const nav = pages
    .map(
      (p) =>
        `<li><a href="${p.path}"${p.path === active ? ' aria-current="page"' : ""}>${p.label}</a></li>`
    )
    .join("");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | ${d.name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Courier+Prime&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>
<a class="skip" href="#main">Bỏ qua điều hướng</a>
<header class="top">
  <a class="brand" href="/">${d.name}</a>
  <nav aria-label="Menu chính"><ul>${nav}</ul></nav>
</header>
<main id="main" class="sheet">
${body}
</main>
</body>
</html>`;
}

const home = () =>
  layout({
    title: "Trang bìa",
    active: "/",
    body: `<section class="datapage">
  <div class="photo" aria-hidden="true">AK</div>
  <div class="fields">
    <h1>${d.name}</h1>
    <p class="lead">${d.tagline}</p>
    <dl>
      <div><dt>Nghề nghiệp</dt><dd>${d.role}</dd></div>
      <div><dt>Nơi cư trú</dt><dd>${d.city}</dd></div>
      <div><dt>Năm cấp</dt><dd>${d.issued}</dd></div>
    </dl>
    <p class="hint">Lật từng trang trên thanh menu để xem lý lịch, kỹ năng, sở thích và cách liên hệ.</p>
  </div>
</section>`
  });

const about = () =>
  layout({
    title: "Giới thiệu",
    active: "/about",
    body: `<h1>Giới thiệu</h1>
<div class="two">
  <div class="prose">${d.about.map((t) => `<p>${t}</p>`).join("")}</div>
  <dl class="facts">${d.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
</div>`
  });

const skills = () =>
  layout({
    title: "Kỹ năng",
    active: "/skills",
    body: `<h1>Kỹ năng</h1>
<p class="lead">Mỗi kỹ năng là một con dấu nhập cảnh: tên, mức độ hiện tại và nội dung đã làm được.</p>
<ul class="stamps">
${d.skills
  .map(
    (s, i) => `<li class="stamp s${i % 3}">
  <strong>${s.name}</strong>
  <span class="lv">${s.level}</span>
  <span class="nt">${s.note}</span>
</li>`
  )
  .join("\n")}
</ul>`
  });

const hobbies = () =>
  layout({
    title: "Sở thích",
    active: "/hobbies",
    body: `<h1>Sở thích</h1>
<ul class="entries">
${d.hobbies.map((h) => `<li><h2>${h.title}</h2><p>${h.text}</p></li>`).join("\n")}
</ul>`
  });

const contact = () =>
  layout({
    title: "Liên hệ",
    active: "/contact",
    body: `<h1>Liên hệ</h1>
<p class="lead">Cửa khẩu mở quanh năm. Chọn một kênh bên dưới.</p>
<dl class="facts wide">${d.contact
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${/^https?:/.test(v) ? `<a href="${v}" rel="noopener">${v}</a>` : v}</dd></div>`)
      .join("")}</dl>`
  });

const notFound = (url) =>
  layout({
    title: "Lỗi 404",
    active: "",
    body: `<section class="denied">
  <p class="code">404</p>
  <h1>Không có thị thực cho trang này</h1>
  <p>Đường dẫn <code>${String(url).replace(/[<>&"]/g, "")}</code> không tồn tại trên website.</p>
  <p><a class="btn" href="/">Quay về trang bìa</a></p>
</section>`
  });

module.exports = { home, about, skills, hobbies, contact, notFound };