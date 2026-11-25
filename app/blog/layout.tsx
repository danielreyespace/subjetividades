import type { Metadata } from 'next';
import SjNav from '@/components/SjNav';
import DanielReyes_WhatsAppFloat from '@/components/sections/DanielReyes_WhatsAppFloat';

export const metadata: Metadata = {
  title: {
    template: '%s | Blog SUBJETIVIDADES',
    default: 'Blog — SUBJETIVIDADES',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sj" style={{ minHeight: '100vh' }}>
      {/* NAV */}
      <SjNav />

      {children}

      {/* FOOTER */}
      <footer className="ftr2">
        <div>
          <div className="fbrand">Subjetividades</div>
          <div className="fbrandsub">Psicología Clínica</div>
          <div className="faddr">Alonso de Ercilla 2959, Ñuñoa, Región Metropolitana, Chile · Atención online para todo Chile · © 2026 SUBJETIVIDADES</div>
        </div>
        <div className="flinks">
          <a href="/">Volver al sitio</a>
          <a href="/terapia-individual">Terapia individual</a>
          <a href="/terapia-de-pareja">Terapia de pareja</a>
          <a href="/terapia-sexual">Terapia sexual</a>
          <a href="/terapia-adolescentes">Terapia para adolescentes</a>
          <a href="/prensa">Prensa</a>
          <a href="/blog">Blog</a>
          <a href="/encuadre">Encuadre y consentimiento</a>
          <a href="https://www.instagram.com/subjetividades.cl/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </footer>

      <DanielReyes_WhatsAppFloat />
    </div>
  );
}
