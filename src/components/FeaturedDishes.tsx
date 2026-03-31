import { MessageCircle, Send } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import bgFeatured from '../assets/anhnen2.jpg';
//import lysa1 from '../assets/lysa1.jpeg';
//import lysa2 from '../assets/lysa2.jpeg';
import anh1 from '../assets/anh1.jpg';
import anh2 from '../assets/anh2.jpg';
//import lysa3 from '../assets/lysa3.jpeg';

interface Dish {
  id: number;
  name: string;
  image: string;
  emoji: string;
}

const dishes: Dish[] = [
  {
    id: 1,
    name: 'Phở bò',
    image: anh1,
    emoji: '🍜'
  },

  {
    id: 2,
    name: 'Gà Nướng Mật Ong',
    image: anh2,
    emoji: '🍗'
  },
  //{
    //id: 3,
    //name: 'Lẩu Hải Sản',
    //price: '$150/70 mins/2 FJ, $350/70 mins outcall',
    //description: 'Lẩu hải sản tươi sống: tôm, cua, mực, nghêu với nước lẩu thanh ngọt',
    //image: lysa3,
    //emoji: '🍲'
  //},
  //{
    //id: 4,
    //name: 'Bánh Xèo Miền Tây',
    //price: '$150/70 mins/2 FJ, $350/70 mins outcall',
    //description: 'Bánh xèo giòn rụm với nhân tôm thịt, ăn kèm rau sống và nước chấm đặc biệt',
    //image: 'https://tse1.mm.bing.net/th/id/OIP.BtrLAvs90lYKrzuv5CFbOgHaJQ?pid=Api&P=0&h=180',
   // emoji: '🥞'
  //},
  //{
    //id: 5,
    //name: 'Cơm Tấm Sườn Nướng',
    //price: '$150/70 mins/2 FJ, $350/70 mins outcall',
    //description: 'Sườn nướng thơm phức, cơm tấm dẻo mềm ăn kèm trứng và bì',
    //image: 'https://tse3.mm.bing.net/th/id/OIP.JjbT039YF_32fm6AfNEFIgHaJA?pid=Api&P=0&h=180',
    //emoji: '🍖'
  //},
  //{
    //id: 6,
   // name: 'Bánh Mì Thịt Nướng',
    //price: '$150/70 mins/2 FJ, $350/70 mins outcall',
    //description: 'Bánh mì giòn tan với thịt nướng, pate, rau thơm và nước sốt đậm đà',
    //image: 'https://tse4.mm.bing.net/th/id/OIP.zP3zSV0hHP68mY_KW2SvAAHaJF?pid=Api&P=0&h=180',
    //emoji: '🥖'
  //}
];

export default function FeaturedDishes() {
  const navigate = useNavigate();

  const handleOrder = (dishName: string, platform: 'telegram' | 'whatsapp') => {
    const message = `Xin chào! Tôi muốn đặt món: ${dishName}`;
    const encodedMessage = encodeURIComponent(message);

    if (platform === 'telegram') {
      window.open(`https://t.me/@Cindymassa?text=${encodedMessage}`, '_blank');
    } else {
      window.open(`https://wa.me/+84973909198?text=${encodedMessage}`, '_blank');
    }
  };

  return (
    <section
      id="featured"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgFeatured})` }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-7xl mx-auto">

        <div className="text-center mb-16">

          {/* KHUNG FEATURED LUXURY */}
          <div className="flex justify-center mb-6">
            <div className="relative px-10 py-4 rounded-full bg-white text-yellow-700 font-bold text-xl tracking-widest shadow-[0_0_20px_rgba(250,204,21,0.3)]">

              {/* Viền vàng gradient */}
              <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">
                <div className="w-full h-full rounded-full bg-white"></div>
              </div>

              {/* Nội dung */}
              <span className="relative z-10">
                精品 / FEATURED
              </span>

            </div>
          </div>

          <p className="text-xl text-gray-300">
            
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              onClick={() => navigate(`/food${dish.id}`)}
              className="bg-black/45 backdrop-blur-sm border border-yellow-500/20 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.35)] hover:border-yellow-400/40 hover:shadow-[0_0_25px_rgba(250,204,21,0.18)] transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 text-4xl bg-black/60 border border-yellow-500/30 rounded-full w-16 h-16 flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.15)] backdrop-blur-sm">
                  {dish.emoji}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{dish.name}</h3>
                <p className="text-gray-300 mb-4 whitespace-pre-line">
                </p>

                <div className="flex items-center justify-between mb-4">
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOrder(dish.name, 'telegram');
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Send size={18} />
                    <span className="hidden sm:inline">Telegram</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOrder(dish.name, 'whatsapp');
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageCircle size={18} />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}