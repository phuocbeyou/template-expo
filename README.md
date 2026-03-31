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

Nếu bạn muốn chạy lại lệnh này thủ công (ví dụ sau khi đổi tên thư mục), hãy dùng:
```bash
pnpm post-init
```

### 🎨 Tùy Chỉnh Logo & Màn Hình Chào (Splash)
Để thay đổi bộ nhận diện thương hiệu cho dự án:

1. **Thay đổi file ảnh trong `assets/`**:
   - **App Icon**: Thay thế file `assets/icon.png` (1024x1024 px).
   - **Splash Screen**: Thay thế file `assets/splash.png` (Ảnh lớn, ví dụ: 1284x2778 px).
   - **Android Adaptive Icon**: Thay thế file `assets/adaptive-icon.png` (1024x1024 px).

2. **Cấu hình Màu nền Splash (`app.json`)**:
   Mở `app.json` và cập nhật mã màu tại `expo.splash.backgroundColor`.

3. **Cập nhật Native Code**:
   Sau khi đổi ảnh hoặc màu sắc, hãy chạy lệnh sau để cập nhật vào thư mục `ios/` và `android/`:
   ```bash
   pnpm prebuild
   ```

💡 **Lưu ý**: Dự án đã tích hợp `expo-splash-screen` trong `app/_layout.tsx` để ngăn chặn việc màn hình chào bị tắt quá sớm trước khi ứng dụng sẵn sàng.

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

### 4. Cấu Hình Hot Updater (OTA Updates)
Dự án được tích hợp sẵn `hot-updater` (sử dụng Cloudflare Provider) để quản lý cập nhật OTA thay thế cho `expo-updates`.

Bạn cần điền thông tin vào file `.env.hotupdater`:
```bash
HOT_UPDATER_CLOUDFLARE_R2_BUCKET_NAME=<tên_bucket>
HOT_UPDATER_CLOUDFLARE_ACCOUNT_ID=<account_id>
HOT_UPDATER_CLOUDFLARE_API_TOKEN=<api_token>
HOT_UPDATER_CLOUDFLARE_D1_DATABASE_ID=<database_id>
```

> **Lưu ý**: Nhớ cập nhật lại `baseURL` trong file `app/_layout.tsx` bằng URL của Cloudflare Worker để app gọi API kiểm tra cập nhật.

### 5. Chạy Dự Án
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

### 6. Lệnh Thường Dùng (Scripts)
- `pnpm lint`: Kiểm tra code style với ESLint và Prettier.
- `pnpm format`: Tự động sửa lỗi lint và định dạng lại code.
- `pnpm prebuild`: Tạo lại thư mục `ios` và `android` cục bộ.
- `pnpm build:dev`: Build ứng dụng cho môi trường development (EAS).
- `pnpm build:preview`: Build APK/IPA để test thử nghiệm.
- `pnpm build:prod`: Build ứng dụng chính thức lên Store.

### 7. Cấu Trúc Thư Mục
- `app/`: Thư mục chứa các màn hình và route chính (Expo Router).
- `src/`: Chứa core logic, components, services, hooks, và config.
- `store/`: Quản lý state toàn cục với Zustand.
- `assets/`: Hình ảnh, font, và icon.
- `scripts/`: Chứa các script hỗ trợ (như `post-init`).

---
✨ *Dự án được cấu trúc để dễ dàng mở rộng và bảo trì.*
