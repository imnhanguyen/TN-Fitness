# TN Fitness — Nâng cấp toàn diện thư viện bài tập và Coach Engine
Ngày: 2026-12-25 (ICT)

## 1. Kiến trúc đích
Exercise Registry (ID bất biến, nguồn, version) → Search/Filter → 3D Renderer (lazy) → Coach read-only tools → Danh sách tập do người dùng duyệt → Session/SetLog liên kết ID → Phân tích lịch sử.
Các lớp độc lập để chuyển sang web/iOS/Android mà không mất ID bài tập.

## 2. Nguồn và kiểm định
Upstream TalktoFit 3D Exercises tại commit f28f0b3bc43bdb826dd366a48aceba1b00261d20 có 680 bản ghi, 18 nhóm chuyển động, 22 nhóm cơ, 1.948 mục lỗi minh họa. Mô tả nguồn nói mỗi bài có hai model nam/nữ (mục tiêu 1.360 clip), clip khoảng 160KB, tổng thư viện khoảng 300MB. Chưa tải toàn bộ binary, chưa kiểm chứng từng clip.
MIT cho phép thương mại với copyright notice, gym3d cùng MIT riêng. Giữ notices, không tái sử dụng thương hiệu/logo. Nguồn công bố chuyển động key pose tổng hợp, có hạn chế xuyên bề mặt và màu cơ tương đối. Quy trình kiểm định bắt buộc: data validity → pose/thiết bị/contact QA → chuyên gia HLV duyệt cues và bản dịch → chuyên gia sức khỏe duyệt nội dung giới hạn/cảnh báo → publish version. Không tự gắn nhãn "đã duyệt".

## 3. Bản v1 đang bàn giao
- Catalog nguyên nguồn, validate đầy đủ 680 IDs, chống trùng, dữ liệu cơ/lỗi, nguồn ghim.
- Tìm tiếng Việt/NFD, bí danh phổ biến và tên gốc; bộ lọc 22 nhóm cơ, 18 nhóm chuyển động, thiết bị suy từ tên có ghi nhãn. Yêu thích và shortlist; không xếp hạng độ an toàn.
- HTML offline có thể tải và mở; không phát 3D.
- Module Vite/Three có wrapper player gốc, UI tải theo bài, nam/nữ, tốc độ, phát/dừng, seek, chọn cơ, so sánh lỗi. Script sync data thủ công, không ghi đè, không upload. Build/render 3D chưa kiểm chứng trong môi trường hiện tại.
- Bridge JSON từ danh sách tập sang prototype, stable exerciseId được giữ trong từng hiệp. Không tự kê mức tạ, số hiệp, rep.
- Read-only tool contracts cho AI: searchExercises và getExercise. Không nối Gemini, không host API.
- Tách dữ liệu mã hóa/đăng nhập/sức khỏe khỏi thư viện công cộng. Ứng dụng vẫn là prototype lưu local, không dùng hồ sơ nhạy cảm.

## 4. Metadata mở rộng theo từng bài (khi đã được duyệt)
exerciseId, sourceCommit, nameEN, localizedNameVI, aliases, reviewStatus, movementGroup, muscleWeights (relative only), equipmentCandidates (inferred/verified), variants, gymEquipmentMapping, setupCues, executionCues, commonMistakes, accessibility, 3D clip availability, duration/fps, author/license, reviewedBy/date/version. Difficulty chỉ có khi HLV đánh giá và có định nghĩa; không lấy từ share. Cues, constraints và alternatives phải liên kết bản kiểm định, không để model bịa ID.

## 5. Phát triển Coach và hệ thống
1. Chuẩn hóa 680 bài tiếng Việt: batch gợi ý dịch, thuật ngữ đồng nhất, review nghĩa và kỹ thuật, giữ nguyên tên EN.
2. Bản đồ máy tập của mỗi gym: người dùng chọn thiết bị thực có, QR/tên máy do gym quản lý; máy bận thì AI lọc bài thay thế đã duyệt cùng mục tiêu nhưng không tự kết luận thay thế tương đương.
3. AI chỉ đề xuất exerciseId từ registry; plan gồm draft, rationale, nguồn, session duration, thiết bị, constraints người dùng cung cấp, xác nhận của người dùng/HLV. Đầu ra không phải chẩn đoán, không ép tập khi báo triệu chứng. Các quy tắc an toàn phải được thẩm định.
4. Player: chỉ tải clip đã chọn; cache rigs/skins/equipment, fallback text khi WebGL không có; đo mobile GPU/RAM, tốc độ tải, xử lý offline, chỉ cho phép lỗi hiển thị so sánh có nhãn rõ. Không tự autoplay nếu reduced motion.
5. Lịch sử: theo exerciseId + variation + sourceVersion, ghi số liệu thực kg/reps/RPE/time, đơn vị và tải bodyweight riêng; so sánh các phiên tương đương, không tạo số liệu.
6. Health layer: hydration/meal/rest/sleep logs, thiết bị đeo và Calendar với consent theo scope; AI đọc dữ liệu đúng quyền; không gửi dữ liệu nhạy cảm mặc định.
7. QA: kiểm tra 100% catalog và mapping; render 1.360 clip dự kiến và các lỗi trên cả body; kiểm tra collision, pose, rotation, camera, không vỡ layout; thẩm định coach cues; tiến trình release theo feature flag.
8. Sync upstream: rà changelog/license, diff ID + metadata + asset checksums, không thay thế một cách mù quáng; migrate theo map rõ ràng, giữ lịch sử cũ; test regression.

## 6. Nghiệm thu
- PASS: 6 unit tests catalog, tìm kiếm, filter, favorites, export, read-only contract; smoke tests gym, nhập JSON, source pin, lưu stable ID, manual override.
- PASS: JS syntax và HTML offline inline JS syntax.
- CHƯA: build Vite/Three, tải binary, WebGL/GPU/mobile real-device QA; offline npm cache thiếu three. Cần triển khai trên máy có internet trước khi phát hành.
- CHƯA: bản dịch đủ 680, thẩm định HLV, thiết bị chính xác theo từng phòng gym, AI/Gemini live, app native server/auth. Không merge/deploy main tự động.
