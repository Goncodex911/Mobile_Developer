# ONTIME – Tài liệu Kỹ thuật và Bản đồ Code (Technical README) 🛠️

Tài liệu này phân tích chi tiết kiến trúc kỹ thuật của ứng dụng ONTIME, phương thức quản lý State (Trạng thái) và chỉ rõ các đoạn mã nguồn cụ thể thực thi từng chức năng.

---

## 🏛️ 1. Kiến trúc Trạng thái & Định tuyến (State & Navigation)

Ứng dụng quản lý dữ liệu toàn cục (Global State) bằng **React Context API** kết hợp với hook **`useReducer`** để xử lý các hành động phức tạp đối với danh sách công việc mà không cần cài đặt các thư viện bên thứ ba cồng kềnh như Redux.

### A. Quản lý State Toàn cục (Global State)
- **Tệp quản lý:** [TaskContext.js](file:///d:/CODE/Androi/ONTIME/src/context/TaskContext.js)
  - Khởi tạo Context: `const TaskContext = createContext(null)` (Dòng 4).
  - Khai báo Hook: `export const useTaskContext = () => useContext(TaskContext)` (Dòng 44-50) dùng để lấy dữ liệu/hành động ở bất kỳ component con nào.
  - State `currentUser` (Dòng 8): Quản lý thông tin người dùng đang đăng nhập thông qua `useState(null)`.
  - State `tasks` (Dòng 7): Được quản lý bằng `useReducer` nhận vào reducer và danh sách task mặc định ban đầu.

### B. Bộ xử lý nghiệp vụ Task (Task Reducer)
- **Tệp quản lý:** [taskReducer.js](file:///d:/CODE/Androi/ONTIME/src/reducers/taskReducer.js)
  - Chứa danh sách dữ liệu cứng ban đầu `initialTasks` (Dòng 3-25).
  - Hàm Reducer `taskReducer` (Dòng 27-52) định nghĩa các Case hành động:
    - `ADD_TASK` (Dòng 29-30): Thêm công việc mới vào mảng.
    - `DELETE_TASK` (Dòng 32-33): Xóa công việc dựa trên `id` lọc qua `filter`.
    - `TOGGLE_TASK` (Dòng 35-40): Đảo ngược trạng thái hoàn thành (`completed: !completed`).
    - `EDIT_TASK` (Dòng 42-47): Cập nhật thông tin chi tiết của công việc.

### C. Định tuyến & Chuyển màn hình (Navigation Setup)
- **Tệp quản lý:** [AppNavigator.js](file:///d:/CODE/Androi/ONTIME/src/navigation/AppNavigator.js)
  - Khởi tạo bộ định tuyến:
    - Stack Navigation: `const Stack = createStackNavigator()` (Dòng 15).
    - Bottom Tab Navigation: `const Tab = createBottomTabNavigator()` (Dòng 14).
  - Bộ định tuyến chính `AppNavigator` (Dòng 83-90) kiểm soát:
    - Màn hình Đăng nhập (`Login`).
    - Sau khi đăng nhập thành công, chuyển hướng thay thế sang Bottom Tabs (`Main`).

### D. Quản lý Xác thực & Kết nối API (Auth Context & API Integration)
- **Tệp quản lý:** [AuthContext.js](file:///d:/CODE/Androi/ONTIME/src/context/AuthContext.js)
  - Khởi tạo xác thực: `const AuthContext = createContext()` (Dòng 4).
  - Cấu hình API Endpoint: `export const API_URL = 'http://10.12.82.0:5000/api'` (Dòng 7). Biến này trỏ trực tiếp đến địa chỉ IP Wi-Fi của máy tính đang chạy Backend Server.
  - Cung cấp các hành động bất đồng bộ:
    - `loginAPI` (Dòng 14-31): Gửi yêu cầu `POST /auth/login` kiểm tra tài khoản.
    - `registerAPI` (Dòng 34-51): Gửi yêu cầu `POST /auth/register` tạo tài khoản mới.
    - `googleLoginAPI` (Dòng 54-71): Gửi yêu cầu `POST /auth/google` kèm Google ID Token.
    - `sendOtpAPI` (Dòng 74-86): Gửi yêu cầu `POST /auth/forgot-password` để nhận mã OTP.
    - `resetPasswordAPI` (Dòng 89-101): Gửi yêu cầu `POST /auth/reset-password` để đặt lại mật khẩu mới.

---

## 🏛️ 2. Luồng Làm việc & Trao đổi Dữ liệu (System Workflow Flows)

Ứng dụng sử dụng sơ đồ tuần tự dưới đây để mô tả luồng xác thực và trao đổi mã OTP khôi phục mật khẩu giữa Mobile App, Express API, MongoDB, Google OAuth và SMTP Server:

```mermaid
sequenceDiagram
    autonumber
    actor User as Người dùng
    participant App as Mobile App (ONTIME)
    participant Server as Express API (Server_OnTime)
    participant DB as MongoDB
    participant Google as Google TokenInfo API
    participant SMTP as SMTP Mail Server

    %% Luồng Đăng ký
    rect rgb(240, 248, 255)
        Note over User, DB: Luồng Đăng ký Tài khoản Mới
        User->>App: Nhập Name, Email, Password & Đăng ký
        App->>Server: POST /api/auth/register (name, email, password)
        Server->>DB: Tìm kiếm người dùng bằng email
        DB-->>Server: Trả về kết quả (chưa có)
        Server->>Server: Mã hóa mật khẩu (bcryptjs)
        Server->>DB: Tạo bản ghi User mới
        DB-->>Server: Lưu thành công
        Server-->>App: Trả về JWT Token & Thông tin User
        App-->>User: Đăng nhập tự động & Chuyển vào trang Main
    end

    %% Luồng Đăng nhập Google
    rect rgb(255, 240, 245)
        Note over User, Google: Luồng Đăng nhập bằng Google
        User->>App: Chọn Đăng nhập bằng Google
        App->>App: Lấy mã ID Token từ dịch vụ Google Sign-in
        App->>Server: POST /api/auth/google (idToken, email, name, avatar)
        alt Kiểm thực Token
            Server->>Google: Gửi ID Token xác minh (HTTP GET)
            Google-->>Server: Token hợp lệ (Trả về Email, Tên, Avatar thật)
        else Thất bại / Sử dụng Mock
            Server->>Server: Sử dụng thông tin client cung cấp nếu có
        end
        Server->>DB: Tìm User theo Email
        alt Chưa có tài khoản
            Server->>Server: Tạo mật khẩu ngẫu nhiên & mã hóa
            Server->>DB: Tạo bản ghi User mới từ thông tin Google
        end
        Server-->>App: Trả về JWT Token & Thông tin User
        App-->>User: Điều hướng vào màn hình Dashboard
    end

    %% Luồng Khôi phục mật khẩu OTP
    rect rgb(245, 255, 250)
        Note over User, SMTP: Luồng Quên & Khôi phục mật khẩu (OTP)
        User->>App: Nhập Email yêu cầu khôi phục mật khẩu
        App->>Server: POST /api/auth/forgot-password (email)
        Server->>DB: Kiểm tra Email có tồn tại
        DB-->>Server: Hợp lệ (Tìm thấy user)
        Server->>Server: Sinh mã OTP ngẫu nhiên gồm 6 chữ số
        Server->>DB: Lưu bản ghi OTP (email, otp, expires: 5 phút)
        Server->>SMTP: Gửi Mail yêu cầu gửi OTP (Nodemailer)
        SMTP-->>User: Gửi email OTP tới Hộp thư đến
        Server-->>App: Trả về trạng thái thành công (Success: true)
        User->>App: Điền mã OTP nhận được & Mật khẩu mới
        App->>Server: POST /api/auth/reset-password (email, otp, newPassword)
        Server->>DB: Truy vấn OTP khớp với email và mã
        DB-->>Server: OTP hợp lệ (Chưa hết hạn)
        Server->>Server: Mã hóa mật khẩu mới
        Server->>DB: Cập nhật mật khẩu của User & Xóa mã OTP
        Server-->>App: Đặt lại mật khẩu thành công!
        App-->>User: Thông báo thành công & Quay lại trang đăng nhập
    end
```

---

## 🔍 3. Bản đồ Code Chức năng (Feature Code Mapping)

### 🔑 Chức năng 1: Đăng nhập & Xác thực (Login & Authentication)
* **Mô tả:** Người dùng nhập thông tin đăng nhập hoặc chọn đăng nhập Google. Hệ thống gửi yêu cầu HTTP qua API và quản lý phiên thông qua Context.
* **Tệp nghiệp vụ chính (Frontend):**
  - **Màn hình Đăng nhập:** [LoginScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/LoginScreen.js)
    - Xử lý Đăng nhập thông thường: Hàm `handleLogin` (Dòng 30-62) gọi phương thức `login` lấy từ `useAuth()`.
    - Xử lý Đăng nhập Google: Hàm `handleGoogleLogin` (Dòng 64-107) hiển thị xác nhận và gọi phương thức `googleLogin` truyền mã Google token.
  - **Màn hình Đăng ký:** [RegisterScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/RegisterScreen.js)
    - Hàm `handleRegister` (Dòng 33-85) gọi phương thức `register` trong `useAuth()`.
  - **Màn hình Quên mật khẩu:** [ForgotPasswordScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/ForgotPasswordScreen.js)
    - Gửi yêu cầu OTP: Hàm `handleSendOtp` (Dòng 44-73) gọi `sendOtp` trong `useAuth()`.
    - Thiết lập mật khẩu mới: Hàm `handleResetPassword` (Dòng 75-111) gọi `resetPassword` trong `useAuth()`.
* **Tệp nghiệp vụ chính (Backend):**
  - **Định nghĩa Routes:** [authRoutes.js](file:///d:/CODE/Androi/Server_OnTime/src/routes/authRoutes.js) cấu hình phân luồng các endpoints `/register`, `/login`, `/google`, `/forgot-password`, `/reset-password`.
  - **Xử lý nghiệp vụ:** [authController.js](file:///d:/CODE/Androi/Server_OnTime/src/controllers/authController.js) thực thi các hàm điều khiển `register`, `login`, `googleLogin`, `sendOtp`, `resetPassword`.

---

### 📝 Chức năng 2: Quản lý Danh sách Công việc (Task Management)
* **Mô tả:** Đọc và quản lý danh sách công việc ở bộ nhớ đệm (Client state).
* **Tệp nghiệp vụ chính:**
  - **Đọc dữ liệu & Bộ lọc:** [TaskScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/TaskScreen.js) dùng `useTaskContext()` để lấy mảng `tasks` và bộ lọc tìm kiếm `searchText`/`filter`.
  - **Thêm mới công việc:** Hàm `handleAddTask` (Dòng 35-47) tạo đối tượng task và gọi `addTask()`.
  - **Đảo trạng thái hoàn thành:** Checkbox tại component [TaskItem.js](file:///d:/CODE/Androi/ONTIME/src/components/TaskItem.js) (Dòng 15-23) gọi `onToggle(task.id)`.
  - **Xóa công việc:** Biểu tượng thùng rác tại component [TaskItem.js](file:///d:/CODE/Androi/ONTIME/src/components/TaskItem.js) (Dòng 41-47) gọi `onDelete(task.id)`.

---

### 📅 Chức năng 3: Lịch Công việc (Calendar View)
* **Mô tả:** Hiển thị lịch biểu, đánh dấu ngày có công việc và lọc nhanh danh sách công việc theo ngày được chọn.
* **Tệp nghiệp vụ chính:**
  - **Giao diện lịch chính:** [CalendarScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/CalendarScreen.js) lặp lưới lịch tháng (Dòng 145-170).
  - **Thành phần hiển thị ngày:** [CalendarDay.js](file:///d:/CODE/Androi/ONTIME/src/components/CalendarDay.js) vẽ chấm tròn màu xanh lá hoặc đỏ dựa trên tham số `hasTask` và `allCompleted`.
  - **Lọc task theo ngày:** Hàm `handleDayPress` (Dòng 55-58) cập nhật ngày và lọc danh sách task qua hàm `getSelectedTasks` (Dòng 51-53).

---

### 📊 Chức năng 4: Thống kê và Biểu đồ (Dashboard Metrics)
* **Mô tả:** Tổng hợp dữ liệu hiệu suất làm việc để hiển thị biểu đồ và cung cấp lời khuyên.
* **Tệp nghiệp vụ chính:**
  - **Thống kê:** [DashboardScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/DashboardScreen.js) tính toán biến `totalTasks`, `completedTasks`, và tỷ lệ phần trăm `completionRate` (Dòng 21-25).
  - **Thanh tiến độ:** Render thanh tiến độ ngang ở dòng 72-80 dựa trên tỷ lệ phần trăm tiến trình.
  - **Biểu đồ tròn:** Style CSS dựng vòng tròn màu viền tương phản tại lớp `.circleOuter` (Dòng 287-298).

---

### 👤 Chức năng 5: Hồ sơ Cá nhân & Đăng xuất (Profile & Logout)
* **Mô tả:** Quản lý thông tin cá nhân và đăng xuất khỏi phiên làm việc.
* **Tệp nghiệp vụ chính:**
  - **Hiển thị thông tin cá nhân:** [ProfileScreen.js](file:///d:/CODE/Androi/ONTIME/src/screens/ProfileScreen.js) hiển thị các thông tin lấy từ biến `currentUser` của Context.
  - **Hiển thị/Ẩn mật khẩu:** State `showPassword` điều khiển việc che mật khẩu bằng các dấu tròn `••••••••` hoặc hiện văn bản thô (Dòng 135-150).
  - **Hành động đăng xuất:** Hàm `handleLogout` (Dòng 26-42) xóa dữ liệu người dùng (`setCurrentUser(null)`) và định tuyến chuyển về màn hình đăng nhập (`navigation.replace('Login')`).

