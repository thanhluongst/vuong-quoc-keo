/* CẤU HÌNH – bố mẹ có thể sửa file này bằng Notepad.
   1) Âm thanh riêng: chép file .mp3 vào thư mục sounds, rồi điền tên vào đây.
      Để trống '' thì trang dùng âm thanh có sẵn.
      Lưu ý: chỉ dùng âm thanh của mình hoặc được phép dùng, vì trang trên GitHub là công khai. */
window.AM_THANH = {
  dung: '',      // khi trả lời đúng, ví dụ: 'sounds/dung.mp3'
  sai: '',       // khi trả lời sai
  thang: '',     // khi hoàn thành trò chơi
  xu: '',        // khi nhận kẹo
  nhac_nen: ''   // nhạc nền, phát lặp lại
};
/* 2) Lịch thi (năm-tháng-ngày). Sửa lại nếu trường báo ngày khác. */
window.LICH_THI = [
  { ten: 'Trạng Nguyên Tiếng Việt – cấp xã (Thi Hương)', tu: '2027-01-07', den: '2027-01-09', loai: 'tntv' },
  { ten: 'IOE – cấp xã/phường', tu: '2027-01-07', den: '2027-01-09', loai: 'ioe' },
  { ten: 'IOE – cấp tỉnh', tu: '2027-03-04', den: '2027-03-06', loai: 'ioe' },
  { ten: 'Trạng Nguyên Tiếng Việt – cấp tỉnh (Thi Hội)', tu: '2027-03-11', den: '2027-03-13', loai: 'tntv' }
];
