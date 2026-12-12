# Bài 01 – Website giới thiệu cá nhân: "Hộ chiếu số" (Express)

Sinh viên: **Nguyễn Anh Kiệt** · Bài 4: Xây dựng web với Express Framework

Ý tưởng chủ đề: thay vì một trang CV quen thuộc, website được thiết kế như **một cuốn hộ chiếu**.
Trang bìa là trang dữ liệu cá nhân, mỗi kỹ năng là một con dấu nhập cảnh, trang 404 là con dấu từ chối thị thực.

## Cấu trúc thư mục

```
Bt01/
├── images/            # ảnh chụp kết quả
├── public/
│   └── css/
│       └── style.css  # giao diện
├── .gitignore
├── data.js            # nội dung cá nhân
├── package.json
├── package-lock.json
├── Readme.md
├── render.js          # tạo HTML cho từng trang
└── server.js          # khởi tạo Express, route và xử lý 404
```

## Phần 1. Chạy trên máy cá nhân (localhost)

### Bước 1. Khởi tạo dự án Node.js

```bash
cd NodeJS-moi
mkdir Bai04
cd Bai04
mkdir Bt01
cd Bt01
npm init -y
```

Lệnh `npm init -y` tạo file `package.json`. Sau đó thêm vào mục `scripts`:

```json
"scripts": {
  "start": "node server.js"
}
```

### Bước 2. Cài đặt Express

```bash
npm install express
```

### Bước 3. Tạo các tập tin mã

```bash
mkdir images
mkdir public
mkdir public/css
```

Tạo các file `server.js`, `render.js`, `data.js`, `.gitignore` và `public/css/style.css`.

Các route được khai báo trong `server.js`:

| Route | Nội dung | Mã trạng thái |
|-------|----------|---------------|
| `/` | Trang bìa | 200 |
| `/about` | Giới thiệu | 200 |
| `/skills` | Kỹ năng | 200 |
| `/hobbies` | Sở thích | 200 |
| `/contact` | Liên hệ | 200 |
| đường dẫn khác | Trang lỗi | 404 |

Xử lý đường dẫn không tồn tại bằng middleware đặt **sau tất cả các route**:

```js
app.use((req, res) => {
  res.status(404).send(view.notFound(req.originalUrl));
});
```

Giao diện dùng HTML/CSS thuần, có thanh menu điều hướng ở đầu mỗi trang, hiển thị tốt trên cả máy tính và điện thoại.

### Bước 4. Chạy server

```bash
npm start
```

Terminal hiển thị `Server đang chạy tại http://localhost:3000`:

![Cách chạy](images/7-cachchay.jpg)

### Bước 5. Kết quả trên localhost

**Trang bìa** – `http://localhost:3000/`

![Trang bìa](images/1-trangchu.jpg)

**Giới thiệu** – `http://localhost:3000/about`

![Giới thiệu](images/2-gioithieu.jpg)

**Kỹ năng** – `http://localhost:3000/skills`

![Kỹ năng](images/3-kynang.jpg)

**Sở thích** – `http://localhost:3000/hobbies`

![Sở thích](images/4-sothich.jpg)

**Liên hệ** – `http://localhost:3000/contact`

![Liên hệ](images/5-lienhe.png)

**Trang 404** – truy cập đường dẫn không tồn tại, ví dụ `http://localhost:3000/abc`

![Trang 404](images/6-404.jpg)

## Phần 2. Khảo sát và triển khai trên free host

### Khảo sát dịch vụ hosting miễn phí hỗ trợ Node.js

| Dịch vụ | Chạy được Express? | Ưu điểm | Hạn chế |
|---------|--------------------|---------|---------|
| Render (Web Service, gói Free) | Có | Không cần thẻ, kết nối GitHub, tự deploy khi push, có HTTPS | Tự ngủ sau 15 phút không truy cập, mở lại mất khoảng 1 phút |
| Vercel (gói Hobby) | Có, dạng serverless function | Nhanh, CDN toàn cầu, deploy từ GitHub | Phải sửa cấu trúc mã để chạy dạng serverless |
| Koyeb | Có | Deploy từ GitHub, hỗ trợ Node.js | Điều kiện gói miễn phí thay đổi theo thời điểm |

**Lựa chọn: Render.** Lý do: giữ nguyên `server.js` như ở localhost (không phải sửa mã), đăng ký bằng tài khoản GitHub, không cần thẻ thanh toán.

### Cách triển khai trên Render

**1. Chuẩn bị mã.** `server.js` đã dùng cổng do host cấp:

```js
const PORT = process.env.PORT || 3000;
```

**2. Đẩy mã lên GitHub** (từ thư mục gốc chứa `Bai04`):

```bash
git add Bai04
git commit -m "Bai04 Bt01: website gioi thieu ca nhan (Express)"
git push
```

**3. Tạo Web Service trên Render:**

1. Vào https://render.com, chọn **Sign in with GitHub**.
2. Chọn **New → Web Service**, chọn repo chứa bài.
3. Điền cấu hình:
   - **Root Directory:** `Bai04/Bt01`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Bấm **Create Web Service** và đợi trạng thái **Live**.

**4. Kiểm tra:** mở đường link Render cấp, thử 5 route và một đường dẫn sai để thấy trang 404.

**https://ten-app-cua-ban.onrender.com**

![Trang đã triển khai](images/8-render.png)
