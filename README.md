# ONTIME – Ứng dụng Quản lý Công việc Cá nhân 🏆

ONTIME là ứng dụng quản lý công việc được xây dựng trên nền tảng **React Native** & **Expo** với thiết kế hiện đại, tinh tế và sử dụng gam màu hồng chủ đạo (**Pink Theme**). Ứng dụng được thiết kế tối ưu cho trải nghiệm người dùng di động, giúp quản lý công việc hàng ngày một cách trực quan thông qua danh sách công việc, lịch và các chỉ số thống kê hiệu suất cụ thể.

---

## 📂 Cấu trúc Thư mục Dự án

```text
d:\CODE\Androi\ONTIME\
├── App.js                      # Entry point chính của ứng dụng
├── app.json                    # Cấu hình dự án Expo
├── index.js                    # Đăng ký Component gốc của React Native
├── package.json                # Quản lý dependencies và các script chạy dự án
└── src/                        # Thư mục chứa mã nguồn chính
    ├── components/             # Các Component tái sử dụng (CustomButton, TaskItem, CalendarDay, StatCard)
    ├── context/                # Quản lý State toàn cục bằng React Context (TaskContext.js)
    ├── data/                   # Chứa dữ liệu cứng của người dùng (users.js)
    ├── navigation/             # Cấu hình định tuyến (AppNavigator.js)
    ├── reducers/               # Quản lý State phức tạp cho Task (taskReducer.js)
    ├── screens/                # Các màn hình chính (Login, Tasks, Calendar, Dashboard, Profile)
    └── utils/                  # Thư mục trợ giúp (dateHelper.js, theme.js)
```

---

## ✨ Các Chức năng Chính của Ứng dụng

1. **Màn hình Đăng nhập (LoginScreen):**
   - Xác thực người dùng bằng tài khoản và mật khẩu định sẵn trong hệ thống.
   - Hỗ trợ ẩn/hiện mật khẩu trực quan.
   - Đăng nhập bằng tài khoản Google giả lập với hộp thoại nhập Email và Họ tên tùy ý, giúp nhà phát triển hoặc người dùng đăng nhập bằng tài khoản Google của riêng họ thay vì một tài khoản mặc định cố định.
   - Hiển thị thông báo lỗi khi nhập sai thông tin hoặc thiếu trường dữ liệu.

2. **Quản lý Công việc (TaskScreen):**
   - Hiển thị danh sách công việc hiện tại của người dùng.
   - Thêm mới công việc thông qua Modal tương tác sinh động.
   - Đánh dấu hoàn thành hoặc chưa hoàn thành trực tiếp bằng Checkbox.
   - Tìm kiếm công việc theo từ khóa.
   - Lọc công việc theo trạng thái: Tất cả, Chưa xong, Hoàn thành.
   - Xóa công việc khỏi danh sách.

3. **Lịch Công việc (CalendarScreen):**
   - Hiển thị giao diện lịch tháng trực quan với chỉ báo công việc riêng cho từng ngày (Xanh: Tất cả công việc đã hoàn thành, Đỏ: Còn công việc chưa hoàn thành).
   - Chọn ngày bất kỳ để xem danh sách công việc chi tiết của ngày đó.
   - Thêm công việc trực tiếp cho ngày được chọn từ lịch.

4. **Thống kê Hiệu suất (DashboardScreen):**
   - Đã khôi phục hoàn chỉnh trang Thống kê phù hợp với ONTIME (Task Management App).
   - Thống kê chi tiết: Hiệu suất tổng (%), tổng task, số task đã hoàn thành, chưa xong và hôm nay.
   - Biểu đồ 7 ngày gần đây hiển thị trực quan số lượng task hoàn thành và chưa xong qua từng ngày trong tuần.
   - Tóm tắt task hôm nay hiển thị số lượng task xong/còn lại/tổng số.

5. **Hồ sơ Cá nhân (ProfileScreen):**
   - Cho phép người dùng chuyển đổi sang chế độ Chỉnh sửa thông tin cá nhân (Họ và tên, Số điện thoại).
   - Hỗ trợ cập nhật mật khẩu trực tiếp trên ứng dụng. Hệ thống sẽ băm mật khẩu bằng `bcryptjs` trên server và lưu trữ an toàn trong MongoDB.
   - Tự động kiểm tra độ dài mật khẩu mới (tối thiểu 8 ký tự) và khớp với ô xác nhận mật khẩu.
   - Đăng xuất an toàn với Alert xác nhận.

---

## 🏗️ Kiến trúc Hệ thống Full-Stack

Dự án ONTIME hiện tại đã được nâng cấp lên kiến trúc **Full-Stack** hoàn chỉnh:
- **Frontend App:** Xây dựng trên React Native & Expo, gọi API trực tiếp tới máy chủ thông qua [AuthContext.js](file:///d:/CODE/Androi/ONTIME/src/context/AuthContext.js).
- **Backend Server:** Chạy trên Node.js & Express ([Server_OnTime](file:///d:/CODE/Androi/Server_OnTime)), xử lý xác thực, mã hóa mật khẩu qua `bcryptjs` và ký mã thông báo `jsonwebtoken` (JWT).
- **Database:** Sử dụng MongoDB để lưu trữ thông tin người dùng và mã OTP khôi phục mật khẩu.
- **Email Service:** Sử dụng Nodemailer kết hợp tài khoản Gmail SMTP để gửi mã OTP xác thực khôi phục mật khẩu.
- **Google Authentication:** Kiểm thực mã ID Token được gửi từ phía Client bằng dịch vụ Google OAuth2 API (`https://oauth2.googleapis.com/tokeninfo`).

---

## 📂 Các API Endpoints Chính trên Server
- `POST /api/auth/register`: Đăng ký tài khoản người dùng mới (Lưu trực tiếp vào MongoDB).
- `POST /api/auth/login`: Đăng nhập bằng Email & Mật khẩu (Trả về JWT token).
- `POST /api/auth/google`: Đăng nhập bằng Google qua mã token (Xác thực qua Google OAuth và tự động tạo tài khoản mới nếu chưa có).
- `POST /api/auth/forgot-password`: Gửi mã OTP 6 số vào Email của người dùng (Thời gian hiệu lực 5 phút).
- `POST /api/auth/reset-password`: Đặt lại mật khẩu mới bằng cách kiểm thực mã OTP tương ứng.
- `GET /api/auth/profile`: Lấy thông tin chi tiết của người dùng đang đăng nhập (Yêu cầu JWT Bearer Token).
- `PUT /api/auth/profile`: Cập nhật thông tin cá nhân (Tên, số điện thoại, ảnh đại diện, và mật khẩu mới). Mật khẩu mới sẽ được băm bảo mật trước khi lưu.

---

## 🚀 Hướng dẫn Chạy Toàn bộ Dự án

### Bước 1: Khởi động MongoDB
Đảm bảo dịch vụ MongoDB của bạn đang hoạt động trên máy tính cục bộ ở cổng mặc định `27017` (URI kết nối: `mongodb://127.0.0.1:27017/ontime`).

### Bước 2: Khởi động Máy chủ Backend (`Server_OnTime`)
1. Di chuyển vào thư mục máy chủ:
   ```bash
   cd d:\CODE\Androi\Server_OnTime
   ```
2. Cài đặt các gói thư viện cần thiết:
   ```bash
   npm install
   ```
3. Khởi động server ở chế độ phát triển:
   ```bash
   npm run dev
   ```
   *Máy chủ sẽ lắng nghe tại địa chỉ `http://localhost:5000` và kết nối thành công tới MongoDB.*

### Bước 3: Cài đặt và Chạy Ứng dụng di động (`ONTIME`)
1. Di chuyển vào thư mục ứng dụng:
   ```bash
   cd d:\CODE\Androi\ONTIME
   ```
2. Cài đặt các gói thư viện:
   ```bash
   npm install
   ```
3. Chạy máy chủ Expo Metro Bundler:
   ```bash
   npx expo start
   ```
4. **Quét mã QR chạy ứng dụng:**
   - **Gia lập Android:** Nhấn phím **`a`** trên terminal để mở.
   - **Thiết bị di động thật:** Kết nối điện thoại và máy tính vào cùng một mạng Wi-Fi. Mở ứng dụng **Expo Go** trên điện thoại và quét mã QR được tạo từ terminal để chạy trực tiếp ứng dụng với khả năng kết nối trực tiếp đến Server.

