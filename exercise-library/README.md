# TN Fitness — Exercise Library 3D v1
Module độc lập trên nhánh draft, dùng nguồn MIT được ghim commit. Bản danh mục offline **có thể mở ngay**; trình phát WebGL đầy đủ cần phần phụ thuộc và tài nguyên.

## Dùng ngay, không npm
1. Tải `TN-Fitness-Exercise-Library-Offline.html` về máy, mở bằng trình duyệt.
2. Tìm 680 bài, lọc nhóm cơ/chuyển động/thiết bị, lưu yêu thích và thêm vào danh sách.
3. Xuất JSON. Mở prototype TN Fitness, vào **Buổi tập → Thư viện bài tập 3D → Nhập danh sách bài tập (JSON)**. Bắt đầu buổi, chọn bài, rồi ghi kg và lần lặp thực tế.
4. Bản offline không phát 3D, không cần internet; việc lưu localStorage phụ thuộc trình duyệt. Xuất JSON để không mất danh sách.

## Chạy đầy đủ 3D trên PC (Node >=22, Git, WebGL)
Từ thư mục `exercise-library`:
```bash
npm install
npm run sync:data
npm run dev
```
Mở URL mà Vite in ra, chọn bài, bấm **Tải mô hình 3D**. Bản đầy đủ có lựa chọn model nam/nữ, phát/dừng, tốc độ, khung hình, xoay và so sánh lỗi. Cần dung lượng vài trăm MB. Sync ghim commit nguồn, chỉ tải dữ liệu khi người dùng chạy lệnh, kiểm tra đủ 2 clip mỗi bài, từ chối ghi đè `public/data`. Không có credential. Không commit tài nguyên 3D nặng vào TN Fitness. Khi phân phối bản build phải giữ giấy phép.
```bash
npm test
npm run build
npm run preview
# Tái tạo HTML ngoại tuyến:
node scripts/build-offline.mjs
```
Không chạy npm install/sync:data tự động trên máy người dùng. Các phiên bản three/Vite dựa vào package.json nguồn đã kiểm tra qua GitHub; cài đặt/build 3D chưa được xác minh tại môi trường nhiệm vụ do thiếu cache npm / tài nguyên nhị phân. Không xem trạng thái "có clip theo nguồn" là kiểm chứng render 3D.

## Dữ liệu và bản quyền
- Catalog 680 IDs, 18 nhóm chuyển động theo label file `set`, 22 nhóm cơ, 1948 mục lỗi. Dữ liệu danh mục nguyên giá trị nguồn, nén JSON để giảm kích thước.
- Các alias tiếng Việt là hỗ trợ tìm kiếm, chưa phải bản dịch chính thức đủ 680 tên. Thiết bị suy ra từ tên, ghi `equipmentSource: inferred-from-title`; chưa xác minh tại gym. Không suy luận mức độ khó, mức tạ, nguy cơ hoặc chỉ định.
- Các file player TypeScript là nguyên bản MIT ở commit nguồn. Hệ thống TN Fitness chỉ tạo wrapper, kiểm tra lỗi, giao diện và contract.
- Nguồn: https://github.com/cihataykas/talktofit-3d-exercises, commit `f28f0b3bc43bdb826dd366a48aceba1b00261d20`.
- Giữ `licenses/TALKTOFIT-MIT.txt` và `licenses/GYM3D-MIT.txt`. Gym3d là MIT riêng; không sử dụng tên/logo TalktoFit làm thương hiệu TN Fitness.
- Model chuyển động tổng hợp không phải motion capture; màu cơ, share chỉ tương đối; chưa được TN Fitness thẩm định kỹ thuật/y tế. Chỉ cho phép AI truy xuất dữ liệu, không coi minh họa là chỉ định cá nhân.

## AI integration contract
`src/coach-tools.mjs`: tạo công cụ **chỉ đọc** `searchExercises`, `getExercise` trên index đã kiểm tra. ID có thật, không cho truy vấn tùy ý ngoài schema. Kết quả có provenance và cờ review. Gemini/LLM không gọi thực tế ở phiên bản này. UI yêu cầu xác nhận trước ghi vào buổi tập. Bộ lọc thiết bị không được sử dụng để tự khẳng định tương thích hoặc an toàn.
