import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { LuCloudUpload, LuFileImage, LuScanLine, LuRotateCcw, LuCircleAlert } from 'react-icons/lu';
import './ImageUploader.css';

const ACCEPTED_TYPES = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
};

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ImageUploader({
  file,
  previewUrl,
  isAnalyzing,
  error,
  onFileSelect,
  onAnalyze,
  onReset,
}) {

  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        const errCode = rejection.errors[0]?.code;
        if (errCode === 'file-too-large') {
          onFileSelect(null, 'Ukuran file melebihi 10MB. Silakan pilih file yang lebih kecil.');
        } else if (errCode === 'file-invalid-type') {
          onFileSelect(null, 'Format file tidak didukung. Gunakan format PNG, JPG, atau JPEG.');
        } else {
          onFileSelect(null, 'File tidak valid. Silakan coba lagi.');
        }
        return;
      }
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0], null);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    multiple: false,
    disabled: isAnalyzing,
  });
  
  return (
    <div className="uploader">
      <AnimatePresence mode="wait">
        {!previewUrl ? (
          /* ========== IDLE STATE: Dropzone ========== */
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div
              {...getRootProps()}
              className={`uploader__dropzone ${isDragActive ? 'drag-active' : ''}`}
              role="button"
              tabIndex={0}
              aria-label="Area unggah gambar. Klik atau seret file X-Ray ke sini."
            >
              <input {...getInputProps()} aria-label="Pilih file gambar X-Ray" />
              <div className="uploader__icon" aria-hidden="true">
                <LuCloudUpload />
              </div>
              <p className="uploader__text-main">
                {isDragActive ? 'Lepaskan file di sini...' : 'Seret & Lepas Gambar X-Ray'}
              </p>
              <p className="uploader__text-sub">
                atau <span>klik untuk memilih file</span>
              </p>
              <div className="uploader__formats" aria-label="Format yang didukung">
                <span className="uploader__format-tag">PNG</span>
                <span className="uploader__format-tag">JPG</span>
                <span className="uploader__format-tag">JPEG</span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ========== PREVIEW STATE ========== */
          <motion.div
            key="preview"
            className="uploader__preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35 }}
          >
            {/* Image Preview */}
            <div className="uploader__preview-image-container">
              <img
                src={previewUrl}
                alt="Pratinjau gambar X-Ray yang diunggah"
                className="uploader__preview-image"
              />
              {/* Loading overlay */}
              {isAnalyzing && (
                <motion.div
                  className="uploader__loading-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="uploader__spinner" aria-hidden="true" />
                  <p className="uploader__loading-text">Menganalisis gambar...</p>
                </motion.div>
              )}
            </div>
            {/* File info */}
            <div className="uploader__file-info">
              <div className="uploader__file-details">
                <LuFileImage className="uploader__file-icon" aria-hidden="true" />
                <span className="uploader__file-name">{file?.name}</span>
              </div>
              <span className="uploader__file-size">{file ? formatFileSize(file.size) : ''}</span>
            </div>
            {/* Action buttons */}
            <div className="uploader__actions">
              <button
                className="uploader__btn uploader__btn--primary"
                onClick={onAnalyze}
                disabled={isAnalyzing}
                aria-label="Analisis gambar X-Ray"
              >
                <LuScanLine />
                {isAnalyzing ? 'Menganalisis...' : 'Analisis Sekarang'}
              </button>
              <button
                className="uploader__btn uploader__btn--secondary"
                onClick={onReset}
                disabled={isAnalyzing}
                aria-label="Ganti gambar"
              >
                <LuRotateCcw />
                Ganti Gambar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            className="uploader__error"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            role="alert"
          >
            <LuCircleAlert className="uploader__error-icon" aria-hidden="true" />
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}