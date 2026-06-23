import { motion } from 'framer-motion';
import { LuArrowDown } from 'react-icons/lu';
import './HeroSection.css';

export default function HeroSection() {
  const handleScrollToUpload = (e) => {
    e.preventDefault();
    const el = document.getElementById('klasifikasi');
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      {/* Background effects */}
      <div className="hero__bg-glow" aria-hidden="true" />
      <div className="hero__grid-pattern" aria-hidden="true" />

      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Badge */}
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <span className="hero__badge-dot" aria-hidden="true" />
          Model CNN — Akurasi 96.56%
        </motion.div>

        {/* Title */}
        <h1 className="hero__title">
          Deteksi <span className="gradient-text">Pneumonia</span> dengan
          <br />
          Kecerdasan Buatan
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle">
          Unggah foto rontgen dada Anda dan dapatkan analisis instan menggunakan
          model <strong>deep learning CNN</strong> yang telah terlatih.
          Cepat, akurat, dan mudah digunakan.
        </p>

        {/* CTA */}
        <motion.button
          className="hero__cta"
          onClick={handleScrollToUpload}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Mulai analisis - scroll ke area upload"
        >
          <span>Mulai Analisis</span>
          <LuArrowDown className="hero__cta-icon" />
        </motion.button>

        {/* Stats */}
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="hero__stat">
            <div className="hero__stat-value">96.56%</div>
            <div className="hero__stat-label">Akurasi Model</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">&lt; 3 dtk</div>
            <div className="hero__stat-label">Waktu Analisis</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">CNN</div>
            <div className="hero__stat-label">Deep Learning</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
