# 🌟 DALATAURORA.ID.VN - Portfolio Website

Website portfolio cá nhân với thiết kế hiện đại, responsive và hệ thống phân quyền đăng nhập.

## ✨ Tính năng chính

### 🎨 Giao diện & UX
- **Thiết kế hiện đại** với gradient và hiệu ứng glassmorphism
- **Dark/Light Mode** - Chuyển đổi mượt mà với lưu trạng thái
- **Responsive Design** - Tối ưu cho mọi thiết bị
- **Font Poppins** - Typography đẹp mắt và dễ đọc
- **Parallax Effect** - Hiệu ứng cuộn trang ấn tượng

### 🔐 Hệ thống đăng nhập & phân quyền
- **Đăng nhập/Đăng ký** - Popup modal với validation
- **Phân quyền 2 cấp**:
  - **Admin Hệ Thống** - Quản lý toàn bộ hệ thống
  - **Admin Người Dùng** - Quản lý người dùng
- **Lưu trữ local** - Sử dụng localStorage (demo frontend)
- **Bảng điều khiển** - Giao diện riêng cho từng loại tài khoản

### 🎯 Tương tác
- **Smooth Scrolling** - Cuộn mượt giữa các section
- **Scroll Animations** - Hiệu ứng xuất hiện khi cuộn
- **Counter Animation** - Số liệu thống kê động
- **Typing Animation** - Hiệu ứng gõ chữ cho tiêu đề
- **Ripple Effect** - Hiệu ứng gợn sóng cho buttons
- **Notification System** - Thông báo đẹp mắt

## 🔑 Tài khoản mẫu

### Admin Hệ Thống
- **Username:** `sysadmin`
- **Password:** `sys123`
- **Quyền:** Quản lý toàn bộ hệ thống, xem thống kê người dùng

### Admin Người Dùng
- **Username:** `useradmin`
- **Password:** `user123`
- **Quyền:** Quản lý người dùng, chỉnh sửa hồ sơ

## 📁 Cấu trúc file
```
web/
├── index.html          # Trang chính
├── styles.css          # CSS styles
├── script.js           # JavaScript logic
├── favicon.svg         # Icon website
└── README.md           # Hướng dẫn
```

## 🚀 Cách chạy

### Phương pháp 1: Live Server (Khuyến nghị)
```bash
# Cài đặt Live Server (nếu chưa có)
npm install -g live-server

# Di chuyển vào thư mục web
cd web

# Chạy server
live-server
```

### Phương pháp 2: Mở trực tiếp
- Mở file `index.html` bằng trình duyệt web
- Hoặc kéo thả file vào trình duyệt

## 🎨 Sections

### Hero Section
- **Profile card và thống kê** - Thông tin cá nhân nổi bật
- **Hero badge** - Nhãn giới thiệu
- **Scroll indicator** - Chỉ báo cuộn trang

### About Section
- **Đặc điểm nổi bật** - 6 phẩm chất chính
- **Education card** - Thông tin học vấn
- **Profile social** - Liên kết mạng xã hội

### Skills Section
- **Phần trăm** - Hiển thị mức độ thành thạo
- **Skill bars** - Thanh tiến trình động
- **Categories** - Phân loại kỹ năng

### Projects Section
- **Project cards** - Thẻ dự án với overlay
- **Badges** - Nhãn công nghệ sử dụng
- **Hover effects** - Hiệu ứng khi di chuột

### Contact Section
- **Contact form** - Form liên hệ với validation
- **Social links** - Liên kết mạng xã hội
- **Contact details** - Thông tin liên hệ

## 🛠️ Công nghệ sử dụng

### HTML5
- Semantic markup
- SEO-friendly structure
- Accessibility features

### CSS3
- **CSS Variables** - Hệ thống màu sắc nhất quán
- **Flexbox & Grid** - Layout hiện đại
- **Backdrop Filter** - Hiệu ứng glassmorphism
- **Animations & Transitions** - Hiệu ứng mượt mà
- **Media Queries** - Responsive design
- **Dark Mode** - Chế độ tối với CSS variables

### JavaScript (ES6+)
- **DOM Manipulation** - Thao tác với DOM
- **Event Listeners** - Xử lý sự kiện
- **Intersection Observer** - Scroll animations
- **LocalStorage** - Lưu trữ dữ liệu local
- **Form Validation** - Kiểm tra form
- **Modal System** - Popup đăng nhập/đăng ký
- **Authentication** - Hệ thống xác thực
- **Role-based UI** - Giao diện theo phân quyền

## 📚 Libraries & CDN
- **Font Awesome** - Icons
- **Google Fonts** - Poppins, Inter fonts
- **AOS (Animate On Scroll)** - Scroll animations

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-color: #6366f1;      /* Indigo */
--primary-light: #818cf8;      /* Light Indigo */
--primary-dark: #4f46e5;       /* Dark Indigo */

/* Secondary Colors */
--secondary-color: #06b6d4;    /* Cyan */
--accent-color: #f59e0b;       /* Amber */
--success-color: #10b981;      /* Emerald */
--error-color: #ef4444;        /* Red */

/* Text Colors */
--text-primary: #1f2937;       /* Dark Gray */
--text-secondary: #6b7280;     /* Medium Gray */

/* Background Colors */
--bg-primary: #ffffff;         /* White */
--bg-secondary: #f9fafb;       /* Light Gray */
--bg-dark: #111827;            /* Dark */
```

### Typography
- **Headings:** Poppins (600, 700, 800)
- **Body:** Inter (300, 400, 500, 600)
- **Fallback:** System fonts

### Spacing
- **Container:** max-width: 1200px
- **Section padding:** 80px 0
- **Grid gap:** 24px
- **Border radius:** 8px, 12px, 16px

## 🔧 Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong `:root`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... */
}
```

### Thêm dự án mới
```html
<div class="project-card">
    <div class="project-image">
        <img src="path/to/image.jpg" alt="Project Name">
        <div class="project-overlay">
            <div class="project-header">
                <h3>Tên dự án</h3>
                <span class="project-badge">Web App</span>
            </div>
            <p>Mô tả dự án...</p>
            <div class="project-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
            </div>
        </div>
    </div>
</div>
```

### Thêm kỹ năng mới
```html
<div class="skill-item">
    <div class="skill-header">
        <i class="skill-icon fas fa-code"></i>
        <span class="skill-level">Tên kỹ năng</span>
        <span class="skill-percentage">85%</span>
    </div>
    <div class="skill-bar" data-width="85"></div>
</div>
```

## 📱 Responsive Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## ⚡ Tối ưu hóa

### Performance
- **Lazy loading** cho images
- **Minified CSS/JS** (production)
- **Optimized fonts** loading
- **Efficient animations**

### SEO
- **Meta tags** đầy đủ
- **Semantic HTML** structure
- **Open Graph** tags
- **Structured data**

### Accessibility
- **ARIA labels** cho screen readers
- **Keyboard navigation** support
- **High contrast** mode
- **Focus indicators**

## 🔒 Bảo mật (Demo)
⚠️ **Lưu ý:** Đây là demo frontend, không có bảo mật thực tế:
- Mật khẩu được lưu dưới dạng plain text
- Không có mã hóa hay hash
- Chỉ dùng cho mục đích demo

## 📞 Liên hệ
- **Email:** contact@dalataurora.id.vn
- **Website:** https://dalataurora.id.vn
- **GitHub:** [Your GitHub]

---

**Made with ❤️ by [Your Name] - Da Lat University** 