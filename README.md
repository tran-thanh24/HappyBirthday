# FOUR OF US — Một Ngày, Bốn Điều Ước

Website thiệp mời sinh nhật trực tuyến cao cấp dành cho 4 nhân vật chính, thiết kế theo phong cách **Cinematic · Luxury Editorial · Interactive Invitation** với bảng màu đỏ burgundy, trắng kem, vàng champagne và hồng cổ điển.

## Tính năng nổi bật

- **Màn hình mở phong bì 3D có dấu sáp:** Hiệu ứng hạt sáng chuyển động, dấu sáp tách rời, nắp phong bì mở 3D, tấm thiệp trượt lên, camera zoom nhẹ, pháo giấy và âm thanh mở thiệp (~2.5 giây điện ảnh).
- **Hero Section toàn màn hình:** Parallax background, ánh nến vàng ấm chuyển động nhẹ, chữ xuất hiện theo từng dòng và cuộn trang mượt mà.
- **Giới thiệu 4 nhân vật chính:** 4 khung ảnh chân dung editorial ngang tầm nổi bật, màu nhấn riêng đồng bộ với tổng thể và modal xem hồ sơ & lời chúc riêng.
- **Tấm thiệp mời giấy cao cấp:** Thông tin thời gian, địa điểm, dress code kèm bảng màu, nút **Xem chỉ đường** (Google Maps), **Thêm sự kiện vào lịch** (Google Calendar & tải file `.ics`), và **Xác nhận tham dự**.
- **Đồng hồ đếm ngược Realtime:** Hiển thị `NGÀY – GIỜ – PHÚT – GIÂY` theo múi giờ `Asia/Ho_Chi_Minh`, tự động chuyển sang thông báo *"Bữa tiệc đã bắt đầu!"* khi đến giờ.
- **Chương trình sinh nhật (Timeline):** 6 hoạt động từ đón khách đến giao lưu, dễ dàng chỉnh sửa trong `src/config/event.config.ts`.
- **Chiếc bánh sinh nhật tương tác — Bốn Ngọn Nến:** Chạm từng ngọn nến để thắp lửa, nghe hiệu ứng âm thanh và đọc lời chúc riêng; thắp đủ 4 ngọn nến sẽ kích hoạt hiệu ứng pháo giấy, ánh sáng và dòng chữ **"Happy Birthday – Four of Us"**.
- **Sổ lưu bút điện tử & Xác nhận tham dự (RSVP):** Hỗ trợ đầy đủ cả chế độ **Supabase trực tuyến** (kèm bảng quản trị Ban Tổ Chức & xuất file CSV tại nút `Ban Tổ Chức` ở footer hoặc `#admin`) lẫn chế độ **bản tĩnh cục bộ** (tự động lưu trong trình duyệt và hiển thị thông báo minh bạch).
- **Nhạc nền & Hiệu ứng âm thanh:** Không tự phát trước khi có tương tác; tích hợp sẵn giai điệu piano instrumental tạo bằng Web Audio API (100% không lo bản quyền) và hỗ trợ thay bằng file `.mp3` riêng.
- **Tối ưu UI/UX:** Mobile-first, responsive toàn diện, hỗ trợ `prefers-reduced-motion`, lazy loading ảnh chân dung và tối ưu dung lượng hình ảnh.

## Công nghệ sử dụng

- **React 19 + Vite + TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animation & parallax)
- **Lucide React** (icons)
- **Canvas Confetti** (pháo giấy)
- **Supabase** (tùy chọn lưu trữ trực tuyến cho RSVP & Sổ lưu bút)

## Cài đặt & Chạy cục bộ

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển
npm run dev

# 3. Build bản production
npm run build

# 4. Xem trước bản production
npm run preview
```

## Chỉnh sửa thông tin sự kiện (Không cần sửa code giao diện)

Toàn bộ dữ liệu sự kiện được tập trung tại **`src/config/event.config.ts`**, bao gồm:

- `eventName`, `tagline`, `heroQuote`, `companyName`, `companyLogoUrl`
- `heroImageUrl` (ảnh nền Hero trong `public/images/hero-cake.jpg`)
- `celebrants`: Danh sách 4 nhân vật chính (họ tên, phòng ban, ngày sinh, ảnh chân dung, câu giới thiệu, lời chúc riêng, lời chúc ngọn nến, màu chủ đạo)
- `invitation`: Lời mời, ngày/giờ hiển thị, tên & địa chỉ địa điểm, dress code, `googleMapsUrl`
- `dateTime.startIso` & `dateTime.endIso`: Thời gian sự kiện chuẩn ISO-8601 với múi giờ `+07:00` (`Asia/Ho_Chi_Minh`)
- `timeline`: 6 mốc chương trình sự kiện
- `audio.backgroundMusicUrl`: Có thể dán đường dẫn file nhạc `.mp3` trong `public/audio/` hoặc để trống để dùng giai điệu instrumental tích hợp sẵn
- `palette`: Bảng màu chủ đạo

### Thay ảnh chân dung & ảnh Hero

Đặt ảnh vào thư mục `public/images/` và cập nhật đường dẫn tương ứng trong `src/config/event.config.ts`:

- `public/images/hero-cake.jpg` (khuyến nghị tỷ lệ ngang 16:9, tối ưu < 400KB)
- `public/images/celebrant-1.jpg` → `celebrant-4.jpg` (khuyến nghị tỷ lệ dọc 3:4, tối ưu < 200KB)

## Kết nối Supabase (Tùy chọn cho RSVP & Sổ lưu bút trực tuyến)

1. Tạo dự án miễn phí tại [supabase.com](https://supabase.com).
2. Mở **SQL Editor** và chạy toàn bộ nội dung file `supabase/schema.sql` để tạo bảng `wishes`, `rsvps` và cấu hình RLS.
3. Tạo file `.env` từ `.env.example` và điền thông tin:

```env
VITE_SUPABASE_URL=https://<project-id>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

4. Truy cập trang quản trị Ban Tổ Chức bằng cách bấm nút **Ban Tổ Chức** ở cuối trang hoặc thêm `#admin` vào cuối đường dẫn URL để theo dõi danh sách khách tham dự, đọc lời chúc và xuất file CSV.

> Nếu không cấu hình `.env`, website vẫn hoạt động hoàn chỉnh ở chế độ bản tĩnh (lưu dữ liệu cục bộ trên trình duyệt) và tự động thông báo rõ cho khách mời.

## Triển khai (Deploy)

Website có thể triển khai nhanh chóng trên **Vercel**, **Netlify**, hoặc **Cloudflare Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Nếu dùng Supabase, nhớ thêm 2 biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` trong phần Environment Variables của nền tảng triển khai.
