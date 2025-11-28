**Dự án tham dự cuộc thi: Token Swap Bounty - DSUC**


## Hướng dẫn cài đặt & Chạy (Localhost)

Để giám khảo chạy dự án này trên máy local, vui lòng làm theo các bước sau:
1. Cài thư viện:
   `npm install`----- Đợi 30 giây.....
2. Set cấu hình `PHUONG_API_KEY` in [.env.local](.env.local) to your Phuong API key
3. Chạy local hót:
   `npm run dev`
Sau đó truy cập vào đường dẫn hiện ra trên terminal (thường là `http://http://localhost:3000`).



1. Giới thiệu chung
Phuong Swap là một ứng dụng cho phép người dùng hoán đổi qua lại giữa **SOL** và **PHUONG**.
2. Tính năng nổi bật
*   **Về phần (UI/UX):**
    *   Thiết kế tông màu Hồng (Pink Theme) mạnh mẽ, nam tính.
    *   Tối giản => tốc độ tải trang cực nhanh.
*   **Chức năng Swap:**
    *   Hoán đổi SOL ↔ PHUONG.
    *   Tỷ giá cố định: 1 SOL = 100 PHUONG.
    *   Tự động tính toán số lượng nhận được.
*   **Ví & Bảo mật:**
    *   Hỗ trợ kết nối ví Phantom.
    *   Kiểm tra số dư trước khi giao dịch.
*   **Phần Bonus:**
    *   Lưu lại lịch sử giao dịch (Transaction History).
    *   Hỗ trợ nhiều hơn 2 token, nhiều cặp giao dịch
    *   Kiểm tra xem ví bạn có đủ tiền không, bể thanh khoản (Pool) có còn đủ token không.

3. SC in4
*   **Network:** Devnet
*   **Token Name:** PHUONG
*   **Initial Supply:** 1,000 PHUONG
*   **Liquidity Pool:** 10 SOL / 1,000 PHUONG


