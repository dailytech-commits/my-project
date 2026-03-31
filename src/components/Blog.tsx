import { BookOpen, ChevronRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  summary: string;
  image: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Top 10 món ngon địa phương không thể bỏ qua',
    summary: 'Khám phá những món ăn đặc sản được yêu thích nhất tại địa phương với hương vị độc đáo và giá cả phải chăng.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Món địa phương'
  },
  {
    id: 2,
    title: 'Món ăn đặc sản nổi tiếng miền Bắc',
    summary: 'Từ phở Hà Nội đến bún chả, cùng tìm hiểu về những món ăn đặc trưng của vùng đất Bắc Bộ.',
    image: 'https://images.pexels.com/photos/4518844/pexels-photo-4518844.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Đặc sản miền'
  },
  {
    id: 3,
    title: 'Món ăn nên thử khi đến tỉnh X',
    summary: 'Hướng dẫn chi tiết về những món ăn đặc sản và địa điểm ăn uống nổi tiếng tại tỉnh X.',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Du lịch ẩm thực'
  },
  {
    id: 4,
    title: 'Bí quyết chọn đồ ăn tươi ngon',
    summary: 'Chia sẻ kinh nghiệm chọn thực phẩm tươi ngon, đảm bảo chất lượng cho bữa ăn gia đình.',
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Mẹo nấu ăn'
  },
  {
    id: 5,
    title: 'Các quán ăn đêm ngon nổi tiếng',
    summary: 'Danh sách những quán ăn đêm được giới trẻ yêu thích với đa dạng món ăn và không gian thoải mái.',
    image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Khám phá quán'
  },
  {
    id: 6,
    title: 'Món ăn healthy cho người bận rộn',
    summary: 'Gợi ý các món ăn lành mạnh, dễ chế biến phù hợp với lối sống hiện đại và tiết kiệm thời gian.',
    image: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Ăn khỏe'
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mb-4">
            <BookOpen className="text-white" size={28} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mẹo ăn ngon & ẩm thực địa phương
          </h2>
          <p className="text-xl text-gray-600">
            Khám phá kiến thức và câu chuyện thú vị về ẩm thực
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-indigo-600">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.summary}</p>
                <button className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all duration-200">
                  Xem chi tiết
                  <ChevronRight size={20} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
