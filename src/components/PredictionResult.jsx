import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  LuActivity,
  LuShieldCheck,
  LuShieldAlert,
  LuClock,
  LuFileImage,
  LuScanLine,
} from 'react-icons/lu';
import Recommendation from './Recommendation';
import './PredictionResult.css';

export default function PredictionResult({ result, fileName }) {

  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    if (result) {
      // Delay to trigger CSS transition after mount
      const timer = setTimeout(() => {
        setAnimatedWidth(result.confidence);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setAnimatedWidth(0);
    }
  }, [result]);

  const isNormal = result?.label?.toUpperCase() === 'NORMAL';
  const variant = isNormal ? 'normal' : 'pneumonia';

  if (!result) {
    return (
      <div className="result">
        <div className="result__placeholder">
          <div className="result__placeholder-icon" aria-hidden="true">
            <LuScanLine />
          </div>
          <p className="result__placeholder-text">
            Hasil analisis akan ditampilkan di sini setelah Anda mengunggah dan menganalisis gambar X-Ray.
          </p>
        </div>
      </div>
    );
  }
  
  const confidencePercent = (result.confidence * 100).toFixed(2);
  const now = new Date();
  const timeStr = now.toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
  return (
    <motion.div
      className="result"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Header */}
      <div className="result__header">
        <LuActivity className="result__header-icon" aria-hidden="true" />
        <h3 className="result__header-title">Hasil Analisis</h3>
      </div>
      {/* Diagnosis Badge */}
      <motion.div
        className={`result__diagnosis result__diagnosis--${variant}`}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4, type: 'spring', stiffness: 200 }}
        role="status"
        aria-live="polite"
        aria-label={`Diagnosis: ${result.label}`}
      >
        {isNormal ? (
          <LuShieldCheck className="result__diagnosis-icon" />
        ) : (
          <LuShieldAlert className="result__diagnosis-icon" />
        )}
        <span className="result__diagnosis-label">{result.label?.toUpperCase()}</span>
      </motion.div>
      {/* Confidence Bar */}
      <div className="result__confidence">
        <div className="result__confidence-header">
          <span className="result__confidence-label">Tingkat Keyakinan</span>
          <span className="result__confidence-value">{confidencePercent}%</span>
        </div>
        <div className="result__confidence-bar" role="progressbar" aria-valuenow={confidencePercent} aria-valuemin="0" aria-valuemax="100">
          <div
            className={`result__confidence-fill result__confidence-fill--${variant}`}
            style={{ width: `${animatedWidth * 100}%` }}
          />
        </div>
      </div>
      {/* Recommendation */}
      <Recommendation isNormal={isNormal} />
      {/* Meta info */}
      <div className="result__meta">
        <div className="result__meta-item">
          <LuClock className="result__meta-icon" aria-hidden="true" />
          <span>{timeStr}</span>
        </div>
        {fileName && (
          <div className="result__meta-item">
            <LuFileImage className="result__meta-icon" aria-hidden="true" />
            <span>{fileName}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}