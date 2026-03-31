import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import Footer from './components/Footer';
import FoodDetailPage1 from './components/FoodDetailPage1';
import FoodDetailPage2 from './components/FoodDetailPage2';
import AboutSection from './components/AboutSection';
import ImageMarquee from './components/ImageMarquee';

function HomePage() {
  return (
    <>
      <Hero />
      <ImageMarquee />
      <AboutSection />
      <FeaturedDishes />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col">
        {/* Header chung cho toàn bộ website */}
        <Navigation />

        {/* Nội dung từng trang */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/food1" element={<FoodDetailPage1 />} />
            <Route path="/food2" element={<FoodDetailPage2 />} />
          </Routes>
        </main>

        {/* Footer chung cho toàn bộ website */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;