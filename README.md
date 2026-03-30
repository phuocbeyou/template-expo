# Expo Template Project (Debt Flow)

Premium Expo template with Unistyles, Zustand, React Query, and React Hook Form.

## 🛠️ Cách Sử Dụng Template Này

Để tạo một dự án mới dựa trên template này, bạn chỉ cần chạy lệnh sau:

```bash
npx create-expo-app <TÊN_DỰ_ÁN> --template phuocbeyou/template-expo
```

### Tự Động Cấu Hình (Post-init)
Sau khi cài đặt thành công, script `post-init.js` sẽ tự động thực hiện các đầu việc sau:
1.  **Cập nhật `app.json`**: Đổi tên App, Slug, Scheme, Bundle Identifier (iOS) và Package Name (Android).
2.  **Cập nhật `package.json`**: Thay đổi `name` của project.

Sau đó, hãy di chuyển vào thư mục dự án và làm theo các bước cài đặt bên dưới.

---

## 🚀 Hướng Dẫn Cài Đặt và Bắt Đầu

### 1. Yêu Cầu Hệ Thống
Để chạy dự án mượt mà, bạn cần cài đặt:
- **Node.js**: Phiên bản LTS (> 18.0)
- **pnpm**: Dự án sử dụng `pnpm` để quản lý gói. Cài đặt bằng: `npm install -g pnpm`
- **Expo CLI**: Cài đặt bằng: `npm install -g expo-cli`
- **Xcode** (iOS) và **Android Studio** (Android) nếu bạn dự định chạy build native.

### 2. Cài Đặt Package
Clone project về và chạy lệnh sau để cài đặt dependencies:
```bash
pnpm install
```

### 3. Cấu Hình Biến Môi Trường (.env)
Dự án sử dụng các biến môi trường cho API và cấu hình app. Hãy tạo file `.env` bằng cách copy từ `.env.example` và cập nhật các giá trị của bạn:

```bash
cp .env.example .env
```

Những biến quan trọng bạn cần cấu hình:
- `EXPO_PUBLIC_API_URL`: URL cho domain chính của dự án.
- `EXPO_PUBLIC_AUTH_API_URL`: URL cho domain authentication.
- `EXPO_PUBLIC_APP_ENV`: Môi trường ứng dụng (local, development, production).

### 4. Chạy Dự Án
Sử dụng các lệnh sau để khởi chạy ứng dụng:

- **Chạy Expo Dev Client (Khuyên dùng):**
  ```bash
  pnpm start
  ```
- **Chạy trên iOS Simulator:**
  ```bash
  pnpm ios
  ```
- **Chạy trên Android Emulator:**
  ```bash
  pnpm android
  ```

### 5. Lệnh Thường Dùng (Scripts)
- `pnpm lint`: Kiểm tra code style với ESLint và Prettier.
- `pnpm format`: Tự động sửa lỗi lint và định dạng lại code.
- `pnpm prebuild`: Tạo lại thư mục `ios` và `android` cục bộ.
- `pnpm build:dev`: Build ứng dụng cho môi trường development (EAS).
- `pnpm build:preview`: Build APK/IPA để test thử nghiệm.
- `pnpm build:prod`: Build ứng dụng chính thức lên Store.

### 6. Cấu Trúc Thư Mục
- `app/`: Thư mục chứa các màn hình và route chính (Expo Router).
- `src/`: Chứa core logic, components, services, hooks, và config.
- `store/`: Quản lý state toàn cục với Zustand.
- `assets/`: Hình ảnh, font, và icon.
- `scripts/`: Chứa các script hỗ trợ (như `post-init`).

---
✨ *Dự án được cấu trúc để dễ dàng mở rộng và bảo trì.*
