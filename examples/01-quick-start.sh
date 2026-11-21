# Xem tổng quan một nhóm chủ đề
cat 00_introduction/README.md

# Đọc một bài học cụ thể
cat 02_data-types/01_primitive-types/01_string/README.md

# Tìm kiếm nội dung
grep -r "Promise" 12_asynchronous-javascript/

# Đếm tổng số bài học
find . -name "*.md" ! -name "README.md" ! -path "./js-info/*" | wc -l
