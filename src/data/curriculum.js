// 12 chủ đề – 75 bài (Toán 5, Kết nối tri thức với cuộc sống – KNTT).
// Tập 1: Chủ đề 1–6 (Bài 1–35) | Tập 2: Chủ đề 7–12 (Bài 36–75).
// `kind` chọn dạng bài sinh tự động (xem lib/generate.js, lib/grade5Vol1.js và lib/grade5Vol2.js).
const L = (no, title, kind) => ({ no, title, kind })

export const TOPICS = [
  // ===== TẬP 1: CHỦ ĐỀ 1–6 (BÀI 1–35) =====
  { no: 1, vol: 1, title: 'Ôn tập và bổ sung', lessons: [
    L(1, 'Ôn tập số tự nhiên', 'g5_nat_rev'),
    L(2, 'Ôn tập các phép tính với số tự nhiên', 'g5_nat_ops'),
    L(3, 'Ôn tập phân số', 'g5_frac_rev'),
    L(4, 'Phân số thập phân', 'g5_dec_frac'),
    L(5, 'Ôn tập các phép tính với phân số', 'g5_frac_ops_rev'),
    L(6, 'Cộng, trừ hai phân số', 'g5_frac_addsub_diff'),
    L(7, 'Hỗn số', 'g5_mixed_num'),
    L(8, 'Ôn tập hình học và đo lường', 'g5_geo_meas_rev'),
    L(9, 'Luyện tập chung', 'g5_ch1_rev'),
  ] },
  { no: 2, vol: 1, title: 'Số thập phân', lessons: [
    L(10, 'Khái niệm số thập phân', 'g5_dec_intro'),
    L(11, 'So sánh các số thập phân', 'g5_dec_cmp'),
    L(12, 'Viết số đo đại lượng dưới dạng số thập phân', 'g5_meas_to_dec'),
    L(13, 'Làm tròn số thập phân', 'g5_dec_round'),
    L(14, 'Luyện tập chung', 'g5_ch2_rev'),
  ] },
  { no: 3, vol: 1, title: 'Một số đơn vị đo diện tích', lessons: [
    L(15, 'Ki-lô-mét vuông. Héc-ta', 'g5_km2_ha'),
    L(16, 'Các đơn vị đo diện tích', 'g5_area_units'),
    L(17, 'Thực hành và trải nghiệm với một số đơn vị đo đại lượng', 'g5_area_exp'),
    L(18, 'Luyện tập chung', 'g5_ch3_rev'),
  ] },
  { no: 4, vol: 1, title: 'Các phép tính với số thập phân', lessons: [
    L(19, 'Phép cộng số thập phân', 'g5_dec_add'),
    L(20, 'Phép trừ số thập phân', 'g5_dec_sub'),
    L(21, 'Phép nhân số thập phân', 'g5_dec_mul'),
    L(22, 'Phép chia số thập phân', 'g5_dec_div'),
    L(23, 'Nhân, chia số thập phân với 10; 100; 1 000;... hoặc với 0,1; 0,01; 0,001;...', 'g5_dec_muldiv_10'),
    L(24, 'Luyện tập chung', 'g5_ch4_rev'),
  ] },
  { no: 5, vol: 1, title: 'Một số hình phẳng. Chu vi và diện tích', lessons: [
    L(25, 'Hình tam giác. Diện tích hình tam giác', 'g5_triangle'),
    L(26, 'Hình thang. Diện tích hình thang', 'g5_trapezoid'),
    L(27, 'Đường tròn. Chu vi và diện tích hình tròn', 'g5_circle'),
    L(28, 'Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình', 'g5_shape_exp'),
    L(29, 'Luyện tập chung', 'g5_ch5_rev'),
  ] },
  { no: 6, vol: 1, title: 'Ôn tập học kì 1', lessons: [
    L(30, 'Ôn tập số thập phân', 'g5_hk1_dec'),
    L(31, 'Ôn tập các phép tính với số thập phân', 'g5_hk1_dec_ops'),
    L(32, 'Ôn tập một số hình phẳng', 'g5_hk1_shapes'),
    L(33, 'Ôn tập diện tích, chu vi một số hình phẳng', 'g5_hk1_area'),
    L(34, 'Ôn tập đo lường', 'g5_hk1_meas'),
    L(35, 'Ôn tập chung', 'g5_hk1_all'),
  ] },

  // ===== TẬP 2: CHỦ ĐỀ 7–12 (BÀI 36–75) =====
  { no: 7, vol: 2, title: 'Tỉ số và các bài toán liên quan', lessons: [
    L(36, 'Tỉ số. Tỉ số phần trăm', 'g5v2_ratio_pct'),
    L(37, 'Tỉ lệ bản đồ và ứng dụng', 'g5v2_map_scale'),
    L(38, 'Tìm hai số khi biết tổng và tỉ số của hai số đó', 'g5v2_sum_ratio'),
    L(39, 'Tìm hai số khi biết hiệu và tỉ số của hai số đó', 'g5v2_diff_ratio'),
    L(40, 'Tìm tỉ số phần trăm của hai số', 'g5v2_find_pct'),
    L(41, 'Tìm giá trị phần trăm của một số', 'g5v2_pct_of_num'),
    L(42, 'Máy tính cầm tay', 'g5v2_calculator'),
    L(43, 'Thực hành và trải nghiệm sử dụng máy tính cầm tay', 'g5v2_calc_exp'),
    L(44, 'Luyện tập chung', 'g5v2_ch7_rev'),
  ] },
  { no: 8, vol: 2, title: 'Thể tích. Đơn vị đo thể tích', lessons: [
    L(45, 'Thể tích của một hình', 'g5v2_vol_intro'),
    L(46, 'Xăng-ti-mét khối. Đề-xi-mét khối', 'g5v2_cm3_dm3'),
    L(47, 'Mét khối', 'g5v2_m3'),
    L(48, 'Luyện tập chung', 'g5v2_ch8_rev'),
  ] },
  { no: 9, vol: 2, title: 'Diện tích và thể tích của một số hình khối', lessons: [
    L(49, 'Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ', 'g5v2_nets_3d'),
    L(50, 'Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật', 'g5v2_box_area'),
    L(51, 'Diện tích xung quanh và diện tích toàn phần của hình lập phương', 'g5v2_cube_area'),
    L(52, 'Thể tích của hình hộp chữ nhật', 'g5v2_box_vol'),
    L(53, 'Thể tích của hình lập phương', 'g5v2_cube_vol'),
    L(54, 'Thực hành tính toán và ước lượng thể tích một số hình khối', 'g5v2_vol_est'),
    L(55, 'Luyện tập chung', 'g5v2_ch9_rev'),
  ] },
  { no: 10, vol: 2, title: 'Số đo thời gian, vận tốc và chuyển động đều', lessons: [
    L(56, 'Các đơn vị đo thời gian', 'g5v2_time_units'),
    L(57, 'Cộng, trừ số đo thời gian', 'g5v2_time_addsub'),
    L(58, 'Nhân, chia số đo thời gian với một số', 'g5v2_time_muldiv'),
    L(59, 'Vận tốc của một chuyển động đều', 'g5v2_velocity'),
    L(60, 'Quãng đường, thời gian của một chuyển động đều', 'g5v2_dist_time'),
    L(61, 'Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian', 'g5v2_motion_exp'),
    L(62, 'Luyện tập chung', 'g5v2_ch10_rev'),
  ] },
  { no: 11, vol: 2, title: 'Một số yếu tố thống kê và xác suất', lessons: [
    L(63, 'Thu thập, phân loại, sắp xếp các số liệu', 'g5v2_data_collect'),
    L(64, 'Biểu đồ hình quạt tròn', 'g5v2_pie_chart'),
    L(65, 'Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện', 'g5v2_event_ratio'),
    L(66, 'Thực hành và trải nghiệm thu thập, phân tích, biểu diễn số liệu', 'g5v2_stats_exp'),
    L(67, 'Luyện tập chung', 'g5v2_ch11_rev'),
  ] },
  { no: 12, vol: 2, title: 'Ôn tập cuối năm', lessons: [
    L(68, 'Ôn tập số tự nhiên, phân số, số thập phân', 'g5v2_fin_nums'),
    L(69, 'Ôn tập các phép tính với số tự nhiên, phân số, số thập phân', 'g5v2_fin_ops'),
    L(70, 'Ôn tập tỉ số, tỉ số phần trăm', 'g5v2_fin_ratio'),
    L(71, 'Ôn tập hình học', 'g5v2_fin_geo'),
    L(72, 'Ôn tập đo lường', 'g5v2_fin_meas'),
    L(73, 'Ôn tập toán chuyển động đều', 'g5v2_fin_motion'),
    L(74, 'Ôn tập một số yếu tố thống kê và xác suất', 'g5v2_fin_stats'),
    L(75, 'Ôn tập chung', 'g5v2_fin_all'),
  ] },
]

export const LESSONS = TOPICS.flatMap((t) => t.lessons.map((l) => ({ ...l, topic: t.no, vol: t.vol, topicTitle: t.title })))
export const lessonByNo = (no) => LESSONS.find((l) => l.no === no) || LESSONS[0]

export const GOALS = [
  { id: 'kp', label: 'Khám phá' },
  { id: 'hd', label: 'Hoạt động' },
  { id: 'lt', label: 'Luyện tập' },
]
