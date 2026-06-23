import { motion } from 'framer-motion';
import { LuHeartPulse, LuStethoscope, LuInfo } from 'react-icons/lu';
import './Recommendation.css';

export default function Recommendation({ isNormal }) {
  const variant = isNormal ? 'normal' : 'pneumonia';

  return (
    <motion.div
      className={`recommendation recommendation--${variant}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
    >
      <div className="recommendation__header">
        {isNormal ? (
          <LuHeartPulse className="recommendation__icon" aria-hidden="true" />
        ) : (
          <LuStethoscope className="recommendation__icon" aria-hidden="true" />
        )}
        <h4 className="recommendation__title">
          {isNormal ? 'Rekomendasi Kesehatan' : 'Tindakan yang Disarankan'}
        </h4>
      </div>

      <p className="recommendation__text">
        {isNormal ? (
          <>
            Hasil analisis menunjukkan kondisi paru-paru <strong>normal</strong>. 
            Tetap jaga kesehatan paru-paru Anda dengan menghindari paparan polusi, 
            tidak merokok, dan berolahraga secara teratur. 
            Lakukan pemeriksaan rutin jika Anda mengalami gejala pernapasan seperti 
            batuk berkepanjangan, sesak napas, atau demam tinggi.
          </>
        ) : (
          <>
            Hasil analisis menunjukkan indikasi <strong>Pneumonia</strong>. 
            Segera konsultasikan hasil ini dengan <strong>dokter spesialis paru (pulmonolog)</strong>. 
            Bawa hasil rontgen asli untuk pemeriksaan lebih lanjut. 
            Jangan menunda untuk mendapatkan penanganan medis profesional.
          </>
        )}
      </p>

      {/* Medical disclaimer */}
      <div className="recommendation__disclaimer">
        <LuInfo className="recommendation__disclaimer-icon" aria-hidden="true" />
        <p className="recommendation__disclaimer-text">
          Hasil analisis ini bersifat pendukung dan bukan pengganti diagnosis medis profesional. 
          Selalu konsultasikan dengan tenaga medis yang berkualifikasi untuk diagnosis dan 
          penanganan yang tepat.
        </p>
      </div>
    </motion.div>
  );
}
