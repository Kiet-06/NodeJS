# Bài 02 – Website tra cứu sản phẩm: "Kệ linh kiện" (Express)

Sinh viên: **Nguyễn Anh Kiệt** · Bài 4: Xây dựng web với Express Framework

Ý tưởng chủ đề: một cửa hàng linh kiện điện tử nhỏ, mỗi sản phẩm là một **thẻ treo** có lỗ xỏ dây, mã sản phẩm dán nhãn vàng và giá in lớn. Dữ liệu gồm 12 linh kiện, mỗi món có mã, tên, giá và danh mục.

## Cấu trúc thư mục

```
Bt02/
├── images/            # ảnh chụp kết quả
├── public/
│   └── css/
│       └── style.css
├── .gitignore
├── data.js            # mảng 12 sản phẩm
├── package.json
├── package-lock.json
├── Readme.md
├── render.js          # tạo HTML cho từng trang
└── server.js          # Express, các route và xử lý lỗi
```

## Phần 1. Chạy trên máy cá nhân (localhost)

### Bước 1. Khởi tạo dự án Node.js

```bash
cd NodeJS-moi/Bai04
mkdir Bt02
cd Bt02
npm init -y
```

![Khởi tạo dự án](images/0-npm-init.png)

Thêm vào `package.json`:

```json
"scripts": {
  "start": "node server.js"
}
```

### Bước 2. Cài đặt Express

```bash
npm install express
```

![Cài Express](images/0-npm-install.png)

### Bước 3. Tạo dữ liệu và các route

```bash
mkdir images
mkdir public
mkdir public/css
```

Tạo `data.js` chứa mảng 12 sản phẩm, mỗi phần tử có dạng:

```js
{ id: "LK01", name: "Arduino Uno R3", price: 135000, category: "Vi điều khiển", desc: "..." }
```

Các route trong `server.js`:

| Route | Chức năng | Mã trạng thái |
|-------|-----------|---------------|
| `/products` | Danh sách sản phẩm | 200 |
| `/products/:id` | Chi tiết theo mã | 200, hoặc 404 nếu không có mã đó |
| `/search?name=...` | Tìm theo tên, không phân biệt dấu | 200, có thông báo khi không có kết quả |
| `/filter?maxPrice=...` | Lọc giá từ thấp đến cao | 200, hoặc 400 nếu giá không phải số |
| đường dẫn khác | Trang lỗi | 404 |

Xử lý không tìm thấy sản phẩm:

```js
const product = products.find((p) => p.id.toLowerCase() === id);
if (!product) {
  return res.status(404).send(view.productNotFound(req.params.id));
}
```

Tìm kiếm không phân biệt dấu và chữ hoa, chữ thường:

```js
const normalize = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
const results = products.filter((p) => normalize(p.name).includes(normalize(name)));
```

### Bước 4. Chạy server

```bash
npm start
```

![Cách chạy](images/6-cachchay.jpg)

### Bước 5. Kết quả trên localhost

**Danh sách sản phẩm** – `http://localhost:3000/products`

![Danh sách](images/1-trangchu.jpg)

**Chi tiết sản phẩm** – `http://localhost:3000/products/LK01`

![Chi tiết](images/2-sanpham.jpg)

**Tìm kiếm theo tên** – `http://localhost:3000/search?name=cam bien`

![Tìm kiếm](images/3-timkiem.jpg)

**Lọc theo giá** – `http://localhost:3000/filter?maxPrice=50000`

![Lọc giá](images/4-loc.jpg)

**Không tìm thấy sản phẩm** – `http://localhost:3000/products/LK99`

![Không tìm thấy](images/5-khongtimthay.jpg)

## Phần 2. Khảo sát và triển khai trên free host

### Khảo sát dịch vụ hosting miễn phí hỗ trợ Node.js

| Dịch vụ | Chạy được Express? | Ưu điểm | Hạn chế |
|---------|--------------------|---------|---------|
| Render (Web Service, gói Free) | Có | Không cần thẻ, kết nối GitHub, tự deploy khi push, có HTTPS | Tự ngủ sau 15 phút không truy cập, mở lại mất khoảng 1 phút |
| Vercel (gói Hobby) | Có, dạng serverless function | Nhanh, CDN toàn cầu | Phải sửa cấu trúc mã để chạy serverless |
| Koyeb | Có | Deploy từ GitHub, hỗ trợ Node.js | Điều kiện gói miễn phí thay đổi theo thời điểm |

**Lựa chọn: Render**, vì giữ nguyên `server.js` như ở localhost, đăng ký bằng GitHub, không cần thẻ thanh toán.

### Cách triển khai trên Render

1. Đẩy mã lên GitHub:

```bash
git add Bai04
git commit -m "Bai04 Bt02: website tra cuu san pham (Express)"
git push
```

2. Vào https://render.com, chọn **Sign in with GitHub**.
3. Chọn **New → Web Service**, chọn repo `NodeJS`.
4. Cấu hình:
   - **Root Directory:** `Bai04/Bt02`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Bấm **Create Web Service**, đợi trạng thái **Live**.


**https://ten-app-cua-ban.onrender.com**
