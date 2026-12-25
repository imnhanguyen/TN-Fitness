# TN Fitness — AI Personal Coach | Đặc tả nâng cấp v1.0
Ngày: 2026-12-25 (ICT)

## 1. Định vị
Một trung tâm điều hành cá nhân, ưu tiên **huấn luyện viên gym trong từng buổi tập**, kết hợp lập lịch, sức khỏe, dinh dưỡng, nước, nghỉ ngơi, tài liệu và vị trí. Không thay thế nhân viên y tế, không chẩn đoán, không ép người dùng đạt mục tiêu bằng mọi giá.

Nguyên tắc: dữ liệu thật, có nguồn và thời điểm; phân biệt dữ liệu tự nhập, thiết bị đo, ước tính và chưa biết. Không bịa thông số sức khỏe hoặc thành tích.

## 2. Luồng vàng của sản phẩm
- Trước tập: chọn mục tiêu, lịch khả dụng, kinh nghiệm, thiết bị gym, các giới hạn do người dùng/chuyên gia cung cấp; check-in giấc ngủ, cảm nhận, khó chịu. Nếu bất thường, tạm dừng luồng tập và ưu tiên an toàn.
- Trong tập: bắt đầu session; một màn hình tập trung tên bài, video/ảnh minh họa đã kiểm chứng và hướng dẫn kỹ thuật, hiệp, kg/lần, mức gắng sức tự chấm, cảm nhận, nghỉ, thay bài. Ghi bằng nút lớn hoặc giọng nói có xác nhận; có hoàn tác. Cảm biến chỉ là dữ liệu phụ, không tự suy diễn.
- Sau tập: tóm tắt dữ liệu thực ghi; so với lịch sử tương đương và mục tiêu do người dùng/HLV chọn; đánh giá cảm nhận; gợi ý nghỉ và kế hoạch tiếp theo có thể chỉnh hoặc từ chối. Không tự động tăng mức tạ.
- Trong ngày: lịch theo múi giờ, nước đã uống (ml) và mục tiêu phù hợp tự đặt; bữa ăn có nhật ký, khẩu phần và phạm vi ước tính có nhãn; nghỉ, giờ ngủ tự ghi; nhắc tùy chỉnh, chế độ yên lặng.
- Tuần/tháng: xu hướng có thiếu dữ liệu, không suy diễn nguyên nhân; tiếp tục, thay đổi hoặc tạm ngưng kế hoạch theo lựa chọn người dùng.
- Cốt lõi trợ lý: hiểu "hôm nay tập gì?", "còn mấy hiệp?", "ghi 250 ml nước", "đổi lịch tập" và hỏi xác nhận trước khi đổi lịch/ghi dữ liệu. Nếu hành động không được phép, chỉ đề xuất.

## 3. Thiết kế mobile-first
5 tab: Hôm nay | Buổi tập | Sức khỏe | Lịch | Hồ sơ.
Hôm nay là màn hình quyết định (không phải bảng số liệu nhồi nhét). Hiện đúng 1 hành động chính, giờ/ngày, trạng thái check-in, buổi tập và lịch. Trong gym ưu tiên thao tác một tay, chữ số lớn, nút rõ nhãn, hoạt động offline.

Design tokens đề xuất (chưa chạy trình tạo palette từ kho dữ liệu):
- Background #101413, surface #1B211F, elevated #242C29.
- Text #F3F7F4, secondary #ADBCB5.
- Action lime #D5F77D với chữ #17210D; cảnh báo #FFC48F có nhãn chữ, không dùng riêng màu.
- System font hỗ trợ tiếng Việt; body 16px; spacing 8/12/16/24/32; bo 12–18px; nút tối thiểu 44px; focus ring; prefers-reduced-motion.
- Biểu đồ phải chỉ ra đơn vị và khoảng thời gian; mục thiếu ghi "Chưa có dữ liệu"; không dùng chỉ số composite chưa có cơ sở.
- Không dùng gradient tùy tiện, hàng loạt card trang trí, con số ảo, hiệu ứng làm chậm nhập liệu.

Tham chiếu:
- UI Taste: https://www.skills.sh/site/uizze.sh/ui-taste — ưu tiên phân cấp, layout có mục đích, ít chi tiết thừa; bản public ghi rõ MCP tham chiếu vật liệu là tùy chọn trả phí. Không dùng dịch vụ trả phí.
- UI/UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — accessibility, mobile touch, responsive, tương phản, semantic tokens, kiểm thử. Khi có môi trường cài đặt và stack thực, chạy python scripts/search.py "fitness gym personal coach mobile" --design-system -p "TN Fitness" và kiểm chứng kết quả trước khi lưu MASTER.md. Chưa cài hoặc chạy bộ tìm kiếm trong repo ở lần này.

## 4. Mô hình dữ liệu đích
Mọi record có id, userId, createdAt, observedAt, source, timezone, version; nguồn manual/device/estimated/imported, tùy loại.
- Profile: goals, unitSystem, timezone, equipment, trainingExperience, constraints (tùy chọn), privacy consents.
- WorkoutSession, Exercise, SetLog: planned vs actual, reps, weight, unit, effort, notes, start/end, status.
- HydrationLog, MealLog, SleepLog, RecoveryLog, BodyMetric: ghi nhận đơn vị, nguồn, giá trị và khoảng ước tính nếu có.
- CalendarEvent: local time + timezone, provider id, sync status. Location là opt-in theo tác vụ.
- DocumentReference: metadata/encrypted storage pointer; không trích xuất tài liệu nhạy cảm nếu chưa được phép.
- CoachSuggestion: rationale, data inputs, uncertainty, safety gate, action proposal, approval status.
- DeviceSample: observability, device id alias, sync time, raw unit, missingness.

## 5. AI và kết nối (chưa triển khai)
Kiến trúc đề xuất: UI mobile | adapter API | consent + auth | dữ liệu riêng theo user | coach orchestration | safety gate | audit trail. LLM chạy server-side; không để API key trong trình duyệt. Đầu ra coach có JSON schema, xác thực kiểu, đơn vị và quyền. Tách đọc dữ liệu (mặc định), đề xuất, xác nhận, thực thi, kết quả; không tự ghi dữ liệu do model tưởng tượng. Nếu API lỗi thì lưu offline, báo status, không giả phản hồi AI.
- Google AI Studio/Gemini: chỉ tích hợp sau khi có mã nguồn thật, cách xác thực và ngân sách hạn mức; không phát sinh chi phí mặc định.
- Android Health Connect / Apple HealthKit: kết nối native theo quyền từng loại dữ liệu, chỉ đọc khi được cho phép; không cam kết đo nền nếu nền tảng/thiết bị không hỗ trợ.
- Calendar: đọc/ghi theo scope; xem trước thay đổi, xác nhận, không tạo trùng.
- Map: vị trí theo nhu cầu, không theo dõi liên tục mặc định, cho thu hồi quyền.
- Hồ sơ: tài liệu riêng, tối thiểu hóa, mã hóa khi truyền/lưu, xóa và xuất dữ liệu, phân quyền. Không đưa bí mật hoặc dữ liệu người dùng vào Git.
- Chăm sóc sức khỏe: không chẩn đoán, không hướng dẫn thay thuốc, không tính thâm hụt năng lượng cực đoan, không đưa mục tiêu nước đại trà cho mọi người; lưu mục tiêu do người dùng/chuyên gia đã thống nhất. Khi báo dấu hiệu đáng lo, dừng gợi ý tập, hiển thị hướng tìm hỗ trợ phù hợp. Đánh giá y tế chính thức trước phát hành.

## 6. Roadmap và tiêu chí nghiệm thu
| Giai đoạn | Bàn giao | Tiêu chí |
|---|---|---|
| MVP prototype | Dashboard, timer, set log, check-in, nước, bữa ăn, nghỉ, lịch, nhãn tài liệu, xuất/xóa JSON | Nhập thật, lưu/đọc local, không giả AI, không tải dữ liệu lên server |
| P1 Gym engine | Hồ sơ lực tập, template tự chọn/HLV, lịch sử, chỉnh sửa hiệp, thư viện bài tập đã kiểm chứng, offline sync | Tái mở session chính xác; thay bài có lý do; không tự tăng tạ |
| P2 Coach engine | Gemini server-side, JSON tool actions, consent/confirmation, nhật ký quyết định | Test missing data, prompt injection, API timeout, safety escalation, không ghi khi chưa đồng ý |
| P3 Personal hub | Calendar, Health Connect/HealthKit, maps, tài liệu riêng | Permission scope, revoke, nhập trùng, timezone, data provenance, kết nối thất bại |
| P4 Release | Security review, accessibility, usability thực tế trong gym, backup/migration | QA trên mobile thật, không mất dữ liệu, mục tiêu người dùng, không chẩn đoán y khoa |

## 7. Checklist bắt buộc trước release
- Mỗi thông số có nguồn, đơn vị, thời điểm; không tạo giá trị giả để lấp dashboard.
- Không có API key trong client; không gửi dữ liệu sức khỏe cho AI nếu chưa được đồng ý.
- Tất cả input có label, thông báo lỗi; touch ≥44 px; focus điều hướng; kiểm tra 320–1440px, phóng to và trình đọc màn hình.
- Tình huống: refresh timer, qua nửa đêm, hủy buổi, xóa log, lưu thất bại, mất mạng, trùng request, quyền bị thu hồi.
- Luồng an toàn thực tế được chuyên gia thẩm định.
- Không tự merge, deploy public hoặc bật dịch vụ tính phí ngoài yêu cầu.

## 8. Trạng thái thực tế
Repo main hiện chỉ có README AI Studio. Prototype tại prototype/index.html là nền độc lập để duyệt UX, không phải mã nguồn Google AI Studio đã chỉnh sửa. Dữ liệu chỉ localStorage, không mã hóa, không dùng dữ liệu thật nhạy cảm. Chưa kết nối AI/Gemini, health devices, calendar API, bản đồ định vị, upload tài liệu, auth, server, sync, notifications hay release. Bản đồ chỉ mở địa điểm người dùng nhập qua liên kết tìm kiếm khi được bấm.
