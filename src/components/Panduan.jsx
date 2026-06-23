import { motion } from 'framer-motion';
import { LuClipboardCheck } from 'react-icons/lu';

import './Panduan.css'


export default function Panduan() {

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
        <section id="panduan" className="section-panduan">
            <div className="container">
                <motion.div
                    className="section-panduan__header"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <p className="section-panduan__label">
                        <LuClipboardCheck aria-hidden="true" />
                        Cara Penggunaan
                    </p>
                    <h2 className="section-panduan__title">
                        Tiga Langkah Mudah
                    </h2>
                    <p className="section-panduan__subtitle">
                        Proses analisis yang cepat dan sederhana
                    </p>
                </motion.div>

                <motion.div
                    className="section-panduan__steps"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div className="panduan-step" variants={staggerItem}>
                        <div className="panduan-step__number" aria-hidden="true">1</div>
                        <h3 className="panduan-step__title">Unggah Gambar</h3>
                        <p className="panduan-step__desc">
                            Seret atau pilih file gambar rontgen dada dalam format PNG, JPG, atau JPEG.
                        </p>
                    </motion.div>

                    <motion.div className="panduan-step" variants={staggerItem}>
                        <div className="panduan-step__number" aria-hidden="true">2</div>
                        <h3 className="panduan-step__title">Analisis AI</h3>
                        <p className="panduan-step__desc">
                            Klik tombol "Analisis Sekarang" dan tunggu model AI memproses gambar Anda.
                        </p>
                    </motion.div>

                    <motion.div className="panduan-step" variants={staggerItem}>
                        <div className="panduan-step__number" aria-hidden="true">3</div>
                        <h3 className="panduan-step__title">Lihat Hasil</h3>
                        <p className="panduan-step__desc">
                            Dapatkan hasil klasifikasi, tingkat keyakinan, dan rekomendasi tindakan medis.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}