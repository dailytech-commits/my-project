import { ArrowLeft, ChevronLeft, ChevronRight, X, MessageCircle, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, type TouchEvent } from 'react';

import anhnen4 from '../assets/anhnen4.jpg';
import lysa1 from '../assets/lysa1.jpeg';
import lysa6 from '../assets/lysa6.jpeg';
import lysa7 from '../assets/lysa7.jpeg';
import lysa8 from '../assets/lysa8.jpeg';
import lysa9 from '../assets/lysa9.jpeg';
import lysa10 from '../assets/lysa10.jpeg';

export default function FoodDetailPage1() {
  // Dùng để quay lại trang chủ
  const navigate = useNavigate();

  // Mảng chứa toàn bộ ảnh chi tiết của món ăn
  const images = [lysa6, lysa7, lysa8, lysa9, lysa10];

  // currentImage: lưu index của ảnh đang hiển thị
  const [currentImage, setCurrentImage] = useState(0);

  // isOpen: kiểm soát modal xem ảnh fullscreen
  const [isOpen, setIsOpen] = useState(false);

  // Hai state dưới dùng để xử lý thao tác vuốt trên điện thoại / màn hình cảm ứng
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Nút chuyển sang ảnh trước
  const goPrev = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Nút chuyển sang ảnh tiếp theo
  const goNext = () => {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Bắt đầu chạm màn hình: lưu vị trí ngón tay lúc bắt đầu
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchEndX(null);
  };

  // Trong lúc kéo vuốt: cập nhật vị trí hiện tại của ngón tay
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  // Khi thả tay ra: so sánh khoảng cách vuốt để quyết định chuyển ảnh
  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;

    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) goNext();
    else if (distance < -minSwipeDistance) goPrev();
  };

  // Hàm xử lý khi khách nhấn nút đặt món
  // Sau này bạn chỉ cần thay link Telegram và WhatsApp ở đây
  const handleOrder = (platform: 'telegram' | 'whatsapp') => {
    //const message = encodeURIComponent('Xin chào! Tôi muốn đặt món này.');

    if (platform === 'telegram') {
      window.open('https://t.me/your_telegram_username', '_blank');
    } else {
      window.open('https://wa.me/your_whatsapp_number', '_blank');
    }
  };

  return (
    <>
    <section className="relative min-h-screen text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${anhnen4})` }}
        ></div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* Gold luxury glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.10),transparent_55%)]"></div>

        <div className="relative max-w-5xl mx-auto">
          {/* Nút quay lại trang chủ */}
          <button
            onClick={() => navigate('/')}
            className="mb-8 flex items-center gap-2 px-4 py-2 bg-black/50 border border-yellow-500/20 rounded-lg hover:bg-black/70 transition"
          >
            <ArrowLeft size={18} />
            Quay lại
          </button>

          {/* Khung chính của trang chi tiết món ăn */}
          <div className="bg-black/45 backdrop-blur-sm border border-yellow-500/20 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.35)]">
            {/* Ảnh cover lớn đầu trang */}
            <img
              src={lysa1  }
              alt="Món ăn"
              className="w-full h-[400px] object-cover"
            />

            <div className="p-8">
              {/* Tên món ăn - giữ nguyên nội dung của bạn */}
              <h1 className="text-4xl font-bold mb-4">Gà Nướng Mật Ong</h1>

              {/* Khu vực thêm hình ảnh chi tiết */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Thêm hình ảnh</h2>

                <div className="relative">
                  {/* Ảnh slider chính
                      - click vào ảnh để mở fullscreen
                      - vuốt trái/phải trên điện thoại để đổi ảnh */}
                  <div
                    className="overflow-hidden rounded-xl select-none cursor-zoom-in"
                    onClick={() => setIsOpen(true)}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <img
                      src={images[currentImage]}
                      alt={`Ảnh món ăn ${currentImage + 1}`}
                      className="w-full h-[420px] object-cover"
                      draggable={false}
                    />
                  </div>

                  {/* Nút sang ảnh trước */}
                  <button
                    onClick={goPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
                    aria-label="Ảnh trước"
                  >
                    <ChevronLeft />
                  </button>

                  {/* Nút sang ảnh tiếp theo */}
                  <button
                    onClick={goNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
                    aria-label="Ảnh tiếp theo"
                  >
                    <ChevronRight />
                  </button>
                </div>

                {/* Các chấm nhỏ bên dưới để biết đang ở ảnh nào
                    và có thể bấm trực tiếp để chuyển ảnh */}
                <div className="flex justify-center gap-2 mt-4">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-3 h-3 rounded-full transition ${
                        currentImage === index ? 'bg-white' : 'bg-white/40'
                      }`}
                      aria-label={`Chuyển đến ảnh ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Khu vực mô tả món ăn */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Mô tả món ăn</h2>

                <div className="bg-black/50 border border-yellow-500/15 rounded-xl p-6">
                  <p className="text-gray-300 leading-8">
                    Đây là phần mô tả chi tiết của món ăn. Bạn có thể viết về nguyên liệu,
                    hương vị, cách chế biến, điểm đặc biệt của món, hoặc lý do món này được nhiều khách yêu thích.
                  </p>
                </div>
              </div>

              {/* Khu vực video - giữ nguyên để bạn thay link video khác sau */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Video</h2>
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="Food video"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Khu vực nút đặt món nhanh bên dưới video */}
              <div>
                <h2 className="text-2xl font-semibold mb-4">Đặt món ngay</h2>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Nút Telegram */}
                  <button
                    onClick={() => handleOrder('telegram')}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Send size={20} />
                    Telegram
                  </button>

                  {/* Nút WhatsApp */}
                  <button
                    onClick={() => handleOrder('whatsapp')}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageCircle size={20} />
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal fullscreen:
          Khi người dùng bấm vào ảnh thì ảnh sẽ phóng to toàn màn hình */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          {/* Nút đóng modal */}
          <button
            className="absolute top-6 right-6 text-white"
            onClick={() => setIsOpen(false)}
            aria-label="Đóng ảnh"
          >
            <X size={30} />
          </button>

          {/* Ảnh fullscreen hiện tại */}
          <img
            src={images[currentImage]}
            alt={`Ảnh fullscreen ${currentImage + 1}`}
            className="max-w-[90%] max-h-[90%] object-contain"
          />
        </div>
      )}
    </>
  );
}