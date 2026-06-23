import { motion } from 'framer-motion';
import { LuBrain, LuZap, LuShieldCheck, LuInfo } from 'react-icons/lu';
import './Tentang.css';

export default function Tentang() {

    const sectionVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
      },
    };
    
    const staggerContainer = {
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.12 },
      },
    };
    
    const staggerItem = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      },
    };

    return (
        <section id="tentang" className="section-tentang">
            <div className="container">
                <motion.div
                    className="section-tentang__header"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <p className="section-tentang__label">
                        <LuInfo aria-hidden="true" />
                        Tentang Sistem
                    </p>
                    <h2 className="section-tentang__title">
                        Teknologi di Balik PneumoScan AI
                    </h2>
                    <p className="section-tentang__subtitle">
                        Menggunakan model deep learning CNN yang telah dilatih dengan ribuan gambar rontgen untuk klasifikasi pneumonia
                    </p>
                </motion.div>

                <motion.div
                    className="section-tentang__grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div className="tentang-card" variants={staggerItem}>
                        <div className="tentang-card__icon tentang-card__icon--blue" aria-hidden="true">
                            <LuBrain />
                        </div>
                        <h3 className="tentang-card__title">Deep Learning CNN</h3>
                        <p className="tentang-card__text">
                            Model Convolutional Neural Network (CNN) yang telah dioptimasi untuk mendeteksi pola-pola patologis pada gambar rontgen dada.
                        </p>
                    </motion.div>

                    <motion.div className="tentang-card" variants={staggerItem}>
                        <div className="tentang-card__icon tentang-card__icon--cyan" aria-hidden="true">
                            <LuZap />
                        </div>
                        <h3 className="tentang-card__title">Akurasi 96.56%</h3>
                        <p className="tentang-card__text">
                            Model telah divalidasi dengan dataset pengujian dan menunjukkan tingkat akurasi klasifikasi yang tinggi dalam membedakan kondisi normal dan pneumonia.
                        </p>
                    </motion.div>

                    <motion.div className="tentang-card" variants={staggerItem}>
                        <div className="tentang-card__icon tentang-card__icon--green" aria-hidden="true">
                            <LuShieldCheck />
                        </div>
                        <h3 className="tentang-card__title">Analisis Real-time</h3>
                        <p className="tentang-card__text">
                            Proses prediksi dilakukan secara instan setelah gambar diunggah, memberikan hasil diagnosis pendukung dalam hitungan detik.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}