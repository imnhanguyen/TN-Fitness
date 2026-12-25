# Prompt triển khai TN Fitness dành cho Google AI Studio / Gemini / Antigravity / Codex

Đóng vai Product Engineer, UX Designer và AI Safety Architect cho TN Fitness. Đọc docs/UPGRADE-V1.md và prototype/index.html. Trước khi sửa, kiểm tra stack, inventory màn hình, route, schema, API, auth, quyền, lịch sử dữ liệu và các kiểm thử của ứng dụng thật. Nếu repository không có source, yêu cầu bản export; không thay thế nhầm ứng dụng.

**Mục tiêu:** ứng dụng trợ lý AI cá nhân, đặc biệt tập trung từng buổi gym với 5 tab Hôm nay/Buổi tập/Sức khỏe/Lịch/Hồ sơ. Bảo toàn dữ liệu và chức năng đang có, thiết kế lại theo nhiệm vụ ưu tiên từng màn hình. Không sao chép nguyên mẫu giao diện của sản phẩm khác.

**Kỹ năng:** đọc UI Taste tại https://www.skills.sh/site/uizze.sh/ui-taste và UI/UX Pro Max tại https://github.com/nextlevelbuilder/ui-ux-pro-max-skill. Nếu đã cài skill an toàn, chạy truy vấn design system đúng stack và kiểm chứng kết quả. Không tự cài MCP trả phí. Dùng design tokens, mobile-first, tương phản, touch targets, label, focus, trạng thái lỗi/loading/empty, giảm hiệu ứng; mọi text phải có chức năng.

**Luồng ưu tiên:** trước tập check-in; khi tập hiển thị bài, hiệp, tải/rep, RPE tự chấm, bấm giờ nghỉ, lưu offline và đồng hồ bền vững; sau tập tóm tắt, lịch sử, chỉnh kế hoạch có xác nhận. Nhật ký nước, món ăn, thời gian ngủ/nghỉ ghi thủ công lẫn nguồn thiết bị khi được phép. Không tạo dữ liệu sức khỏe giả; không tự đặt ngưỡng nước hoặc ăn kiêng gây hại. Không chẩn đoán hay thay thuốc, không ép tập vì mục tiêu. Khi người dùng ghi triệu chứng bất thường, tạm ngừng gợi ý tập và ưu tiên an toàn.

**AI:** model server-side, tool calls/schema xác thực, nguồn dữ liệu và thời gian, uncertainty, review/confirmation trước hành động thay đổi dữ liệu. Không để secret ở client hoặc Git. Không truyền dữ liệu nhạy cảm qua model khi chưa có consent. Một lần lỗi không được giả kết quả. Không tự phát sinh chi phí, không auto publish, không ghi đè main.

**Thực thi theo PR nhỏ:** 
1. Audit source và data migration; xác nhận stack + ràng buộc.
2. Tạo thư mục design-system của dự án, token + page-specific states.
3. Ship Gym Session + check-in, test timer refresh/midnight/offline, sửa/xóa từng hiệp, pain stop.
4. Kết nối nhật ký ngày, dashboard, lịch. Không thông báo nền giả.
5. Sau khi duyệt, triển khai coach tool validation, auth/consent, sync integrations theo quyền riêng.
6. Chạy test, render từng viewport, báo rõ pass/fail và hạng mục chưa làm; tạo draft PR, không merge hoặc deploy nếu chưa được yêu cầu.

Đầu ra mỗi vòng nâng cấp: mục tiêu, files changed, tính năng thật, bằng chứng test, lỗi còn lại, next action. Nếu thiếu mã nguồn/credential/permission thì dừng đúng điểm, ghi rõ điều kiện, không tuyên bố đã tích hợp.
