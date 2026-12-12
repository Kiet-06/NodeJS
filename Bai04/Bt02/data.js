// Mảng dữ liệu 12 sản phẩm: id (mã), name (tên), price (giá, đồng), category (danh mục)
const products = [
  { id: "LK01", name: "Arduino Uno R3", price: 135000, category: "Vi điều khiển", desc: "Board vi điều khiển phổ biến nhất để học lập trình nhúng, dùng chip ATmega328P." },
  { id: "LK02", name: "ESP32 DevKit V1", price: 120000, category: "Vi điều khiển", desc: "Board có sẵn Wi-Fi và Bluetooth, phù hợp làm thiết bị IoT." },
  { id: "LK03", name: "Raspberry Pi Pico", price: 95000, category: "Vi điều khiển", desc: "Board nhỏ dùng chip RP2040, lập trình bằng MicroPython hoặc C." },
  { id: "LK04", name: "Cảm biến nhiệt độ độ ẩm DHT11", price: 28000, category: "Cảm biến", desc: "Đo nhiệt độ và độ ẩm không khí, giao tiếp một dây." },
  { id: "LK05", name: "Cảm biến siêu âm HC-SR04", price: 22000, category: "Cảm biến", desc: "Đo khoảng cách bằng sóng siêu âm, tầm đo khoảng 2 đến 400 cm." },
  { id: "LK06", name: "Cảm biến chuyển động PIR HC-SR501", price: 25000, category: "Cảm biến", desc: "Phát hiện người di chuyển bằng tia hồng ngoại." },
  { id: "LK07", name: "Màn hình OLED 0.96 inch I2C", price: 65000, category: "Màn hình", desc: "Màn hình 128x64 điểm ảnh, kết nối I2C chỉ cần 4 dây." },
  { id: "LK08", name: "Module relay 5V 1 kênh", price: 18000, category: "Module", desc: "Đóng ngắt thiết bị điện công suất lớn từ tín hiệu 5V." },
  { id: "LK09", name: "Module nguồn breadboard MB102", price: 20000, category: "Nguồn", desc: "Cấp nguồn 3.3V hoặc 5V trực tiếp lên breadboard." },
  { id: "LK10", name: "Pin 18650 3.7V", price: 55000, category: "Nguồn", desc: "Pin Li-ion sạc lại được, dung lượng khoảng 2000 mAh." },
  { id: "LK11", name: "Breadboard 830 lỗ", price: 45000, category: "Dụng cụ", desc: "Bo cắm mạch không cần hàn, dùng để thử nghiệm mạch." },
  { id: "LK12", name: "Bộ dây cắm jumper 120 sợi", price: 35000, category: "Dụng cụ", desc: "Dây cắm đực-đực, đực-cái, cái-cái nhiều màu và độ dài." }
];

module.exports = products;