import { LuShieldCheck } from 'react-icons/lu';
import './Footer.css';

export default function Footer() {

    const year = new Date().getFullYear();
    
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__brand">
                    <div className="footer__brand-icon" aria-hidden="true">
                        <LuShieldCheck />
                    </div>
                    PneumoScan AI
                </div>
                <p className="footer__disclaimer">
                    Aplikasi ini menggunakan model kecerdasan buatan untuk membantu analisis gambar rontgen dada.
                    Hasil analisis bersifat pendukung dan tidak menggantikan diagnosis dari tenaga medis profesional.
                </p>
                <div className="footer__divider" aria-hidden="true" />
                <p className="footer__copyright">
                    &copy; {year} <span>PneumoScan AI</span>. Dibuat untuk keperluan edukasi dan penelitian.
                </p>
            </div>
        </footer>
    );
}
