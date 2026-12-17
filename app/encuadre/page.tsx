import type { Metadata } from 'next';
import SjNav from '@/components/SjNav';
import DanielReyes_WhatsAppFloat from '@/components/sections/DanielReyes_WhatsAppFloat';

const BASE_URL = 'https://subjetividades.cl';
const PDF_URL = '/daniel-reyes/documentos/encuadre-consentimiento-informado.pdf';

export const metadata: Metadata = {
  title: 'Encuadre y consentimiento informado | SUBJETIVIDADES',
  description:
    'Encuadre terapéutico y consentimiento informado de SUBJETIVIDADES: cómo trabajamos, confidencialidad, ficha clínica (Ley 20.584), atención online, honorarios, terapia de pareja y con adolescentes.',
  alternates: { canonical: `${BASE_URL}/encuadre` },
  openGraph: {
    title: 'Encuadre y consentimiento informado | SUBJETIVIDADES',
    description:
      'Cómo trabajamos y los acuerdos que sostienen el proceso terapéutico en SUBJETIVIDADES: confidencialidad, honorarios, atención online, terapia de pareja y con adolescentes.',
    url: `${BASE_URL}/encuadre`,
    siteName: 'Subjetividades. Psicología Clínica',
    locale: 'es_CL',
    type: 'article',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1 },
  },
};

const schemaData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalWebPage',
  name: 'Encuadre y consentimiento informado para psicoterapia',
  description:
    'Documento que describe cómo trabaja SUBJETIVIDADES y los acuerdos que sostienen el proceso terapéutico: confidencialidad, ficha clínica, atención online, honorarios, terapia de pareja y con adolescentes.',
  inLanguage: 'es-CL',
  url: `${BASE_URL}/encuadre`,
  isPartOf: { '@type': 'WebSite', name: 'Subjetividades. Psicología Clínica', url: BASE_URL },
  publisher: {
    '@type': 'MedicalClinic',
    '@id': `${BASE_URL}/#clinic`,
    name: 'Subjetividades. Psicología Clínica',
    url: BASE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Alonso de Ercilla 2959',
      addressLocality: 'Ñuñoa',
      addressRegion: 'Región Metropolitana',
      addressCountry: 'CL',
    },
  },
};

type Section = { n: string; title: string; body: React.ReactNode };

const sections: Section[] = [
  {
    n: '01',
    title: 'Cómo trabajamos',
    body: (
      <>
        <p className="lead-p first">
          La psicoterapia es una relación profesional de colaboración, confidencial y voluntaria. Trabajamos con un enfoque integrativo: elegimos las intervenciones con mejor respaldo y las adaptamos a cada persona.
        </p>
        <p className="lead-p">
          Las primeras sesiones son de evaluación. En ellas se exploran el motivo de consulta y la historia relevante, y se acuerdan objetivos que pueden reformularse a medida que el trabajo avanza.
        </p>
        <p className="lead-p">
          La mayoría de las personas obtiene beneficios de la psicoterapia. También es esperable que en algunos momentos aparezca malestar: hablar de ciertos temas remueve, y los cambios generan tensión en uno mismo y en los vínculos. Por eso cuidamos el ritmo del proceso. No es posible garantizar resultados, pero sí un trabajo serio y revisado en conjunto.
        </p>
      </>
    ),
  },
  {
    n: '02',
    title: 'Duración, frecuencia y término',
    body: (
      <>
        <p className="lead-p first">
          Las sesiones duran 50 minutos y su frecuencia, habitualmente semanal, se acuerda según el momento del proceso. Si llegas tarde, la sesión termina a la hora pactada.
        </p>
        <p className="lead-p">
          Cada dos o tres meses revisamos el proceso: qué ha cambiado, qué no, y si conviene ajustar el foco, la frecuencia o cerrar. Puedes terminar la terapia cuando lo decidas; recomendamos una sesión de cierre. Si tu terapeuta considera que otro profesional o una evaluación complementaria te serviría más, te lo dirá y te ayudará con la derivación.
        </p>
      </>
    ),
  },
  {
    n: '03',
    title: 'Confidencialidad',
    body: (
      <>
        <p className="lead-p first">
          Lo conversado en sesión está protegido por el secreto profesional, conforme al Código de Ética del Colegio de Psicólogos de Chile. Las únicas excepciones son el riesgo grave para tu vida o la de otra persona, la vulneración grave de derechos de niños, niñas, adolescentes u otras personas vulnerables, y una orden judicial u otra obligación legal. En esos casos se comparte solo lo estrictamente necesario y, cuando es posible, se conversa contigo antes.
        </p>
        <p className="lead-p">
          Los casos se revisan en supervisión clínica dentro del equipo. Cualquier contacto con terceros (médicos, colegio, familia, empleador) requiere tu autorización expresa.
        </p>
      </>
    ),
  },
  {
    n: '04',
    title: 'Ficha clínica y datos personales',
    body: (
      <>
        <p className="lead-p first">
          Cada atención se registra en una ficha clínica, como exige la Ley 20.584. Tus datos se usan solo para tu atención, la administración del proceso y el cumplimiento de obligaciones legales; nunca con fines comerciales.
        </p>
        <p className="lead-p">
          WhatsApp y el correo son canales de coordinación, no de contenido clínico.
        </p>
      </>
    ),
  },
  {
    n: '05',
    title: 'Atención online',
    body: (
      <p className="lead-p first">
        La terapia por videollamada sigue los mismos acuerdos que la presencial. Requiere conectarse desde un lugar privado, con conexión estable y nunca mientras se conduce. Ninguna de las partes graba las sesiones sin acuerdo previo por escrito. Si la conexión se cae, tu terapeuta te llamará por teléfono.
      </p>
    ),
  },
  {
    n: '06',
    title: 'Emergencias',
    body: (
      <>
        <p className="lead-p first">
          Subjetividades no es un servicio de urgencia. Ante una crisis o un riesgo vital:
        </p>
        <ul className="emg">
          <li><span className="emg-num">131</span><span>SAMU</span></li>
          <li><span className="emg-num">*4141</span><span>Línea de prevención del suicidio · gratuita, 24 horas</span></li>
          <li><span className="emg-num">Urgencia</span><span>Servicio de urgencia más cercano</span></li>
        </ul>
      </>
    ),
  },
  {
    n: '07',
    title: 'Honorarios y cancelaciones',
    body: (
      <>
        <p className="lead-p first">
          El valor de la sesión se acuerda al inicio del proceso; existen valores especiales para personas en Fonasa. Cualquier cambio de valor se avisa con 30 días de anticipación. El pago se realiza el mismo día de la sesión.
        </p>
        <p className="lead-p">
          Por cada sesión se emite una boleta, que puede presentarse para reembolso en Isapre o seguro complementario según las condiciones de cada plan. Algunos planes exigen orden médica o diagnóstico.
        </p>
        <p className="lead-p">
          Las sesiones se cancelan o reprograman con al menos 24 horas de anticipación; de lo contrario se cobran completas. Si es tu terapeuta quien cancela, la sesión se reprograma sin costo.
        </p>
      </>
    ),
  },
  {
    n: '08',
    title: 'Terapia de pareja',
    body: (
      <p className="lead-p first">
        En la terapia de pareja quien consulta es la relación, y la ficha clínica es común. Lo dicho en sesiones individuales no se mantiene como secreto frente a la otra persona cuando impide el trabajo de pareja. La terapia de pareja no es una evaluación pericial: no se emiten informes para juicios de familia, salvo orden de un tribunal.
      </p>
    ),
  },
  {
    n: '09',
    title: 'Terapia con adolescentes',
    body: (
      <p className="lead-p first">
        El proceso con menores de 18 años requiere el consentimiento de su padre, madre o representante legal. El contenido de las sesiones es reservado; con la familia se comparte la asistencia, una visión general del proceso y lo necesario para acompañarlo. Ante una situación de riesgo, se informa a los adultos responsables.
      </p>
    ),
  },
];

export default function EncuadrePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <div className="sj" style={{ minHeight: '100vh' }}>
        <SjNav />

        {/* HERO */}
        <section className="phero">
          <div className="inner">
            <div className="lab">Información para pacientes</div>
            <h1>Encuadre y consentimiento informado</h1>
            <p>Este documento describe cómo trabajamos y los acuerdos que sostienen el proceso terapéutico. Cualquier duda sobre su contenido puede conversarse en sesión.</p>
            <a className="hcta" href={PDF_URL} target="_blank" rel="noopener noreferrer">Descargar PDF</a>
          </div>
        </section>

        {/* CONTENIDO */}
        <section className="band">
          <div className="wrap760">
            {sections.map((s) => (
              <div key={s.n} className="encsec">
                <h2 className="sec"><span className="encnum">{s.n}</span>{s.title}</h2>
                <div className="encbody">{s.body}</div>
              </div>
            ))}

            <p className="encfoot">
              Documento vigente de SUBJETIVIDADES · Psicología Clínica.{' '}
              <a href={PDF_URL} target="_blank" rel="noopener noreferrer">Descargar en PDF</a> para imprimir o firmar.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="ftr2">
          <div>
            <div className="fbrand">Subjetividades</div>
            <div className="fbrandsub">Psicología Clínica</div>
            <div className="faddr">Alonso de Ercilla 2959, Ñuñoa, Región Metropolitana, Chile · Atención online para todo Chile</div>
          </div>
          <div className="flinks">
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
    </>
  );
}
