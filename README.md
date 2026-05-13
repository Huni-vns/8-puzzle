8-Puzzle AI Solver (BFS, DFS, Greedy, A*)
Một ứng dụng web tương tác trực quan nhằm giải quyết bài toán 8-Puzzle bằng các thuật toán tìm kiếm trong không gian trạng thái (State-space Search). Dự án minh họa sự khác biệt về hiệu quả giữa các thuật toán tìm kiếm mù (Uninformed Search) và tìm kiếm thông minh (Informed Search).
🚀 Tính năng
Giải đố tự động: Hỗ trợ 4 thuật toán: BFS, DFS, Greedy Best-First Search và A*.

Trực quan hóa (Visualization): Xem từng bước di chuyển của lời giải với tốc độ tùy chỉnh.

Tùy biến trạng thái: Cho phép nhập trạng thái bất kỳ hoặc tạo ngẫu nhiên (đảm bảo luôn có lời giải).

Phân tích hiệu năng: Hiển thị số bước, số lượng node đã duyệt và thời gian thực thi.

🧠 Thuật toán & Heuristic

Dự án sử dụng các kỹ thuật cốt lõi sau:

BFS: FIFO, Đảm bảo tìm ra lời giải ngắn nhất nhưng tốn bộ nhớ.

DFS: LIFO, Tìm kiếm theo chiều sâu (có giới hạn) để tránh lặp vô hạn.

Greedy: Sử dụng hàm Heuristic để ưu tiên các trạng thái có vẻ gần đích nhất.

A*: Kết hợp chi phí thực tế g(n) và chi phí ước tính h(n) để tìm lời giải tối ưu một cách hiệu quả nhất.

Heuristic: Sử dụng manhattan distance để tính toán khoảng cách giữa trạng thái hiện tại và đích.

