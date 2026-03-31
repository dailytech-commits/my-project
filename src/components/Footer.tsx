import { MessageCircle, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-black/95 text-white border-t border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent mb-4">
              SingaporeFood
            </h3>
            <p className="text-gray-400 leading-relaxed">
             
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-300">Contact Us</h4>
            <div className="flex gap-3">
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-yellow-500/30 bg-black/40 rounded-full flex items-center justify-center text-yellow-300 hover:bg-yellow-500/10 hover:shadow-[0_0_15px_rgba(250,204,21,0.25)] hover:scale-110 transition-all duration-200"
              >
                <Send size={20} />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-yellow-500/30 bg-black/40 rounded-full flex items-center justify-center text-yellow-300 hover:bg-yellow-500/10 hover:shadow-[0_0_15px_rgba(250,204,21,0.25)] hover:scale-110 transition-all duration-200"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            <p className="text-gray-400 mt-4 text-sm">
              
            </p>
          </div>
        </div>

        <div className="border-t border-yellow-500/10 pt-8">
          <p className="text-center text-gray-400">
            &copy; 2026 SingaporeFoods. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}