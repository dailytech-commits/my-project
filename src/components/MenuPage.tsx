import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Phở Bò Tái',
    price: '55,000đ',
    description: 'Phở bò tái với nước dùng thanh ngọt',
    image: 'https://images.pexels.com/photos/1907228/pexels-photo-1907228.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'noodles'
  },
  {
    id: 2,
    name: 'Bún Bò Huế',
    price: '50,000đ',
    description: 'Bún bò Huế cay nồng đậm đà',
    image: 'https://images.pexels.com/photos/4518842/pexels-photo-4518842.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'noodles'
  },
  {
    id: 3,
    name: 'Gà Nướng Muối Ớt',
    price: '110,000đ',
    description: 'Gà ta nướng muối ớt thơm lừng',
    image: 'https://images.pexels.com/photos/1059943/pexels-photo-1059943.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'grilled'
  },
  {
    id: 4,
    name: 'Sườn Nướng BBQ',
    price: '95,000đ',
    description: 'Sườn heo nướng BBQ kiểu Mỹ',
    image: 'https://images.pexels.com/photos/1251208/pexels-photo-1251208.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'grilled'
  },
  {
    id: 5,
    name: 'Tôm Hùm Nướng Phô Mai',
    price: '450,000đ',
    description: 'Tôm hùm tươi sống nướng phô mai thơm béo',
    image: 'https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'seafood'
  },
  {
    id: 6,
    name: 'Cua Hoàng Đế Hấp',
    price: '380,000đ',
    description: 'Cua hoàng đế hấp gừng sả',
    image: 'https://images.pexels.com/photos/1125240/pexels-photo-1125240.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'seafood'
  },
  {
    id: 7,
    name: 'Nem Rán Hải Sản',
    price: '35,000đ',
    description: 'Nem rán giòn với nhân hải sản tươi ngon',
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'snacks'
  },
  {
    id: 8,
    name: 'Bánh Tôm Hồ Tây',
    price: '40,000đ',
    description: 'Bánh tôm giòn rụm đặc sản Hà Nội',
    image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'snacks'
  }
];

const categories = [
  { id: 'all', name: 'Tất cả', emoji: '🍽️' },
  { id: 'noodles', name: 'Món nước', emoji: '🍜' },
  { id: 'grilled', name: 'Đồ nướng', emoji: '🍗' },
  { id: 'seafood', name: 'Hải sản', emoji: '🦐' },
  { id: 'snacks', name: 'Ăn vặt', emoji: '🍡' }
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const handleOrder = (dishName: string, platform: 'telegram' | 'whatsapp') => {
    const message = `Xin chào! Tôi muốn đặt món: ${dishName}`;
    const encodedMessage = encodeURIComponent(message);

    if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${encodedMessage}`, '_blank');
    } else {
      window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
    }
  };

  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Menu món ăn
          </h2>
          <p className="text-xl text-gray-600">
            Khám phá đầy đủ thực đơn của chúng tôi
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
              }`}
            >
              <span className="mr-2">{category.emoji}</span>
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                <div className="text-xl font-bold text-indigo-600 mb-3">{item.price}</div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleOrder(item.name, 'telegram')}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors"
                  >
                    <Send size={14} />
                    <span className="hidden sm:inline">TG</span>
                  </button>
                  <button
                    onClick={() => handleOrder(item.name, 'whatsapp')}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle size={14} />
                    <span className="hidden sm:inline">WA</span>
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
