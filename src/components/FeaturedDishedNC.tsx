import { MessageCircle, Send } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import lysa1 from '../assets/lysa1.jpeg';
import lysa2 from '../assets/lysa2.jpeg';
import anh1 from '../assets/anh1.jpg';
import anh2 from '../assets/anh2.jpg';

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
    image:  anh1,
    emoji: '🍜'
  },

{
    id: 2,
    name: 'Gà Nướng Mật Ong',
    image: anh2,
    emoji: '🍗'
  }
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
    <section id="featured" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured
          </h2>
          <p className="text-xl text-gray-300">
            
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              onClick={() => navigate(`/food${dish.id}`)}
              className="bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 text-4xl bg-slate-700 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                  {dish.emoji}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{dish.name}</h3>
                <p className="text-gray-300 mb-4 whitespace-pre-line">
                  //{dish.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-indigo-600">{dish.price}</span>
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