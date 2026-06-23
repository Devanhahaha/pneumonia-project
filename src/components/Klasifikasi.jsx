import { useState, useCallback } from 'react';
import ImageUploader from './ImageUploader';
import PredictionResult from './PredictionResult';
import { predictImage } from '../services/api';
import { LuScanLine } from 'react-icons/lu';
import { motion } from 'framer-motion';
import './Klasifikasi.css'


export default function Klasifikasi() {

    // Classification state
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleFileSelect = useCallback((selectedFile, errorMsg) => {
        if (errorMsg) {
            setError(errorMsg);
            return;
        }
        setError(null);
        setResult(null);
        setFile(selectedFile);
        if (selectedFile) {
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
        }
    }, []);

    const handleAnalyze = useCallback(async () => {
        if (!file) return;
        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            const data = await predictImage(file);
            setResult(data);
        } catch (err) {
            setError(err.message || 'Terjadi kesalahan saat menganalisis gambar.');
        } finally {
            setIsAnalyzing(false);
        }
    }, [file]);

    const handleReset = useCallback(() => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setFile(null);
        setPreviewUrl(null);
        setResult(null);
        setError(null);
        setIsAnalyzing(false);
    }, [previewUrl]);

    const sectionVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
      },
    };

    return (
        <section id="klasifikasi" className="section-klasifikasi">
            <div className="container">
                <motion.div
                    className="section-klasifikasi__header"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <p className="section-klasifikasi__label">
                        <LuScanLine aria-hidden="true" />
                        Klasifikasi X-Ray
                    </p>
                    <h2 className="section-klasifikasi__title">
                        Unggah & Analisis Gambar Rontgen
                    </h2>
                    <p className="section-klasifikasi__subtitle">
                        Pilih gambar rontgen dada untuk mendapatkan hasil prediksi dari model AI
                    </p>
                </motion.div>

                <div className="section-klasifikasi__grid">
                    {/* Left: Image Uploader */}
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <ImageUploader
                            file={file}
                            previewUrl={previewUrl}
                            isAnalyzing={isAnalyzing}
                            error={error}
                            onFileSelect={handleFileSelect}
                            onAnalyze={handleAnalyze}
                            onReset={handleReset}
                        />
                    </motion.div>

                    {/* Right: Prediction Result */}
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <PredictionResult result={result} fileName={file?.name} />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}