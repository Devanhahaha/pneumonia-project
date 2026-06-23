import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import Klasifikasi from './components/klasifikasi';
import Tentang from './components/Tentang';
import Panduan from './components/Panduan';

import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="app__main">
        {/* ====== HERO SECTION ====== */}
        <HeroSection />

        {/* ====== KLASIFIKASI SECTION ====== */}
        <Klasifikasi />

        {/* ====== TENTANG SECTION ====== */}
        <Tentang />

        {/* ====== PANDUAN SECTION ====== */}
        <Panduan />
      </main>

      <Footer />
    </div>
  );
}
