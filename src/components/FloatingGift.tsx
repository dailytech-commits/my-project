import { Gift, X } from 'lucide-react';
import { useState } from 'react';

export default function FloatingGift() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Chúc mừng! Mã ưu đãi đã được gửi đến email: ${email}`);
    setEmail('');
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 flex items-center justify-center z-40 animate-bounce"
        aria-label="Nhận ưu đãi"
      >
        <Gift className="text-white" size={28} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-6 relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="text-white" size={20} />
              </button>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
                  <Gift className="text-pink-500" size={40} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Nhận ưu đãi món ăn miễn phí
                </h3>
                <p className="text-white/90">
                  Điền email để nhận mã giảm giá và danh sách món ăn đặc biệt
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <label htmlFor="gift-email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email của bạn
                </label>
                <input
                  id="gift-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Nhận ưu đãi ngay
              </button>

              <p className="text-center text-sm text-gray-500 mt-4">
                Chúng tôi cam kết bảo mật thông tin của bạn
              </p>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
