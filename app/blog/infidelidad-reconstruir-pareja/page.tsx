import type { Metadata } from 'next';
import SchedulingLink from '@/components/SchedulingLink';

const TITLE = 'Después de una infidelidad: lo que muestra la investigación sobre reconstruir la pareja';
const URL = 'https://subjetividades.cl/blog/infidelidad-reconstruir-pareja';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'Qué dicen los estudios sobre las parejas que hacen terapia tras una infidelidad, cómo se trabaja en las sesiones y por qué mantener el secreto empeora el pronóstico. SUBJETIVIDADES, terapia de pareja en Ñuñoa y online.',
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: TITLE,
    description:
      'Qué muestran los estudios de seguimiento sobre las parejas que hacen terapia después de una infidelidad y cómo se organiza el tratamiento. Escrito por Daniel Reyes Pace, Director de SUBJETIVIDADES.',
    url: URL,
    type: 'article',
    locale: 'es_CL',
    authors: ['Daniel Reyes Pace'],
    images: [
      {
        url: 'https://subjetividades.cl/daniel-reyes/photos/headshot-professional.png',
        width: 1200,
        height: 630,
        alt: 'Daniel Reyes Pace — Psicólogo clínico, Director SUBJETIVIDADES',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// Fuente única de las preguntas frecuentes: alimenta el schema FAQPage y la sección visible.
const faqs = [
  {
    q: '¿Se puede recuperar una pareja después de una infidelidad?',
    a: 'Sí, en una proporción importante de los casos. En el principal estudio de seguimiento, algo más de la mitad de las parejas que hicieron terapia tras una infidelidad revelada seguía junta cinco años después, con niveles de satisfacción similares a los de parejas que no vivieron una infidelidad.',
  },
  {
    q: '¿Cuánto dura una terapia de pareja por infidelidad?',
    a: 'No hay una duración estándar. La etapa inicial de crisis suele extenderse por dos o tres meses, y el proceso completo acostumbra a tomar entre seis meses y un año, según la gravedad de lo ocurrido y lo que la pareja decida.',
  },
  {
    q: '¿Conviene contar una infidelidad que la pareja no ha descubierto?',
    a: 'Es una decisión personal que conviene pensar con apoyo profesional. La investigación indica que las parejas que hacen terapia mientras una infidelidad se mantiene oculta tienen peor evolución que aquellas en que el hecho se conoce.',
  },
  {
    q: '¿Sirve la terapia individual si mi pareja no quiere asistir?',
    a: 'Sí. Un espacio individual ayuda a elaborar lo ocurrido, a manejar los síntomas de la etapa aguda y a tomar decisiones con mayor claridad, tanto para quien fue engañado como para quien fue infiel.',
  },
];

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: TITLE,
      datePublished: '2026-11-16',
      dateModified: '2026-11-16',
      inLanguage: 'es-CL',
      author: {
        '@type': 'Person',
        '@id': 'https://subjetividades.cl/#dr-daniel-reyes',
        name: 'Daniel Reyes Pace',
        jobTitle: 'Psicólogo clínico, Director SUBJETIVIDADES',
        url: 'https://subjetividades.cl/prensa',
      },
      publisher: {
        '@type': 'MedicalClinic',
        '@id': 'https://subjetividades.cl/#clinic',
        name: 'Subjetividades. Psicología Clínica',
        url: 'https://subjetividades.cl',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const P = 'text-[16px] text-slate-600 leading-relaxed mb-6';
const H2 = 'text-[22px] font-bold text-slate-900 mt-10 mb-4';
const LINK = 'text-teal-700 underline hover:text-teal-800';
const CARD = 'block p-5 border border-slate-100 rounded-[12px] no-underline hover:border-teal-200 transition-colors group';
const CARD_TITLE = 'text-sm font-semibold text-slate-800 group-hover:text-teal-700 transition-colors mb-1';

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

export default function InfidelidadReconstruirParejaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <main className="artpage max-w-[760px] mx-auto px-6 py-16">
        <nav className="text-[13px] text-slate-400 mb-8">
          <a href="/" className="hover:text-teal-600 no-underline transition-colors">Inicio</a>
          {' / '}
          <a href="/blog" className="hover:text-teal-600 no-underline transition-colors">Blog</a>
          {' / '}
          <span className="text-slate-600">Después de una infidelidad</span>
        </nav>

        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[12px] font-semibold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md">Terapia de pareja</span>
            <span className="text-[12px] text-slate-400">16 de noviembre, 2026 · 7 min lectura</span>
          </div>
          <h1 className="text-[clamp(26px,4vw,38px)] font-bold text-slate-900 leading-tight tracking-tight mb-5">
            Después de una infidelidad: lo que muestra la investigación sobre reconstruir la pareja
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Cuando a los terapeutas de pareja se les pide ordenar los problemas que atienden según el daño que causan y la dificultad de tratarlos, la infidelidad aparece entre los primeros lugares. Así lo registró una{' '}
            <Ext href="https://doi.org/10.1037/0893-3200.11.3.361">encuesta a terapeutas</Ext>{' '}
            publicada en 1997 por Whisman, Dixon y Johnson, y el resultado coincide con la experiencia de cualquiera que trabaje en esta área. Los estudios de seguimiento, sin embargo, entregan un panorama menos sombrío que el que suelen imaginar quienes acaban de descubrir un engaño.
          </p>
          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="text-sm font-semibold text-slate-800">Daniel Reyes Pace</div>
            <div className="text-[13px] text-slate-400">Psicólogo clínico · Especialista en terapia de pareja y sexual</div>
          </div>
        </header>

        <article className="prose prose-slate max-w-none">
          <h2 className="text-[22px] font-bold text-slate-900 mt-2 mb-4">Lo que se ha medido</h2>
          <p className={P}>
            La mejor información disponible proviene de un ensayo clínico estadounidense que asignó a 134 parejas con malestar serio a dos formas de terapia de pareja conductual. En 19 de ellas había una infidelidad.{' '}
            <Ext href="https://doi.org/10.1037/0022-006X.73.1.144">Atkins, Eldridge, Baucom y Christensen</Ext>{' '}
            compararon en 2005 su evolución con la del resto. Las parejas con infidelidad comenzaron el tratamiento en peores condiciones, pero aquellas en que el hecho se conocía antes de la terapia o se reveló durante ella mejoraron a un ritmo mayor que las demás, y al terminar no se distinguían del grupo sin infidelidad.
          </p>
          <p className={P}>
            El mismo equipo siguió a estas parejas durante cinco años. En el{' '}
            <Ext href="https://doi.org/10.1037/cfp0000012">estudio de Marín, Christensen y Atkins</Ext>, publicado en 2014, se había divorciado el 43% de las parejas con una infidelidad revelada (6 de 14), frente al 23% de las parejas sin infidelidad (26 de 115). Entre las que seguían casadas, la satisfacción con la relación y la estabilidad del vínculo eran equivalentes a las de las parejas que nunca pasaron por una infidelidad.
          </p>
          <p className={P}>
            Los autores advierten que la muestra es pequeña y que se trata de matrimonios heterosexuales que buscaron tratamiento, por lo que estas cifras no pueden trasladarse sin más a todas las parejas. Aun así, describen dos trayectorias bien diferenciadas. Algo más de la mitad de las parejas que hicieron terapia después de una infidelidad conocida seguía junta cinco años más tarde y en buenas condiciones. El resto se separó.
          </p>

          <h2 className={H2}>El peso del secreto</h2>
          <p className={P}>
            El dato más llamativo del seguimiento se refiere a las parejas en que la infidelidad permaneció oculta durante el tratamiento y solo se supo después. Eran cinco, y cuatro se habían divorciado a los cinco años. Durante la terapia habían mostrado una mejoría inicial seguida de un deterioro marcado.
          </p>
          <p className={P}>
            Con cinco casos no se puede afirmar gran cosa en términos estadísticos. El hallazgo es coherente, de todos modos, con lo que se observa en la consulta: resulta muy difícil reparar una relación cuando uno de sus miembros desconoce lo que hay que reparar. Por eso, cuando alguien pide terapia de pareja mientras mantiene una relación paralela que no piensa revelar ni terminar, lo indicado suele ser comenzar por un espacio individual donde pueda decidir qué quiere hacer.
          </p>

          <h2 className={H2}>Qué le ocurre a quien descubre</h2>
          <p className={P}>
            La persona que se entera suele pasar semanas con pensamientos intrusivos, imágenes que no puede apartar, dificultad para dormir y una necesidad apremiante de conocer detalles. Revisa teléfonos, vuelve sobre fechas y conversaciones, y alterna entre la rabia y el miedo a la pérdida. Gordon, Baucom y Snyder, los investigadores que más han estudiado el tema, proponen entender esta reacción como la respuesta a un trauma interpersonal, porque lo que se derrumba es el conjunto de supuestos sobre la pareja y sobre la propia historia que permitía sentirse a salvo.
          </p>
          <p className={P}>
            Esa lectura tiene respaldo empírico. En una muestra probabilística de adultos casados o convivientes,{' '}
            <Ext href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4919212/">Whisman encontró en 2016</Ext>{' '}
            que haber descubierto una infidelidad de la pareja durante el último año se asociaba a una probabilidad mayor de presentar un episodio depresivo mayor en ese mismo período.
          </p>
          <p className={P}>
            Quien fue infiel también suele estar mal, con culpa, vergüenza y, a veces, un duelo por la relación que terminó y que no puede expresar ante su pareja. Atender ese malestar no equivale a justificar lo ocurrido, y dejarlo fuera de la terapia tiende a empobrecer el trabajo.
          </p>

          <h2 className={H2}>Cómo se trabaja en terapia</h2>
          <p className={P}>
            El modelo de{' '}
            <Ext href="https://pubmed.ncbi.nlm.nih.gov/15114949/">Gordon, Baucom y Snyder</Ext>, publicado en 2004, es el más documentado y organiza el tratamiento en tres etapas.
          </p>
          <p className={P}>
            La primera se ocupa del impacto. La pareja llega desbordada y lo urgente es contener: acordar cómo y cuándo hablar del tema para que no ocupe todas las horas del día, establecer qué pasará con el contacto con la tercera persona, resolver asuntos prácticos como la convivencia o qué decir a los hijos, y cuidar el sueño y el funcionamiento básico de ambos.
          </p>
          <p className={P}>
            La segunda busca comprender. Se reconstruye el contexto en que ocurrió la infidelidad, incluyendo el estado de la relación, la situación personal de quien fue infiel y las circunstancias externas. Es la etapa más delicada, porque explicar cómo se llegó a ese punto no puede convertirse en trasladar la responsabilidad a quien fue engañado. La decisión de ser infiel pertenece a quien la tomó, aunque la relación tuviera problemas que ambos habían descuidado.
          </p>
          <p className={P}>
            La tercera se orienta a decidir. Con una comprensión más completa de lo que pasó, la pareja evalúa si quiere y puede continuar, y en qué condiciones. El perdón, en este modelo, se entiende como un proceso por el cual la persona herida deja de estar gobernada por el hecho. Perdonar no supone olvidar ni excusar, y tampoco obliga a seguir juntos.
          </p>
          <p className={P}>
            Ninguna de estas etapas tiene una duración fija. En nuestra experiencia, la fase aguda rara vez dura menos de dos o tres meses, y la recuperación de la confianza se mide en un plazo bastante más largo.
          </p>

          <h2 className={H2}>Cuando el resultado es la separación</h2>
          <p className={P}>
            Una terapia de pareja que termina en separación puede haber cumplido su función. Hay parejas que, al examinar lo ocurrido, concluyen que la infidelidad fue la manera en que uno de los dos salió de una relación que ya había terminado, o que el daño excede lo que están dispuestas a reparar. Separarse habiendo entendido qué pasó es distinto de hacerlo en medio de la crisis, sobre todo cuando hay hijos y la relación como padres va a continuar.
          </p>

          <h2 className={H2}>Lo que cada pareja entiende por infidelidad</h2>
          <p className={P}>
            Parte del trabajo consiste en precisar cuál era el acuerdo que se rompió. Para algunas parejas la infidelidad comienza con un contacto sexual. Para otras, con una intimidad emocional sostenida, con conversaciones ocultas en una aplicación o con el consumo de ciertos contenidos. Las parejas que tienen acuerdos de no exclusividad también viven infidelidades cuando esos acuerdos se transgreden. En todos los casos lo que hiere es la combinación de ocultamiento y ruptura de lo pactado, y reconstruir supone volver explícito un acuerdo que muchas veces nunca se conversó.
          </p>
          <p className={P}>
            En SUBJETIVIDADES ofrecemos{' '}
            <a href="/terapia-de-pareja" className={LINK}>terapia de pareja</a>{' '}
            para estas situaciones, en modalidad presencial en Ñuñoa o por videollamada para todo Chile. También recibimos a quienes prefieren comenzar solos, ya sea porque descubrieron una infidelidad o porque son quienes la cometieron.
          </p>
        </article>

        {/* FAQ */}
        <section className="mt-14 border-t border-slate-100 pt-12">
          <h2 className="text-[22px] font-bold text-slate-900 mb-8">Preguntas frecuentes sobre infidelidad y terapia de pareja</h2>
          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-base font-semibold text-slate-800 mb-2">{q}</h3>
                <p className="text-[15px] text-slate-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Fuentes */}
        <section className="mt-12 border-t border-slate-100 pt-8">
          <h2 className="text-base font-bold text-slate-900 mb-4">Fuentes y referencias</h2>
          <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-slate-500">
            <li>
              Whisman, M. A., Dixon, A. E. y Johnson, B. (1997).{' '}
              <Ext href="https://doi.org/10.1037/0893-3200.11.3.361">Therapists&apos; perspectives of couple problems and treatment issues in couple therapy</Ext>. <em>Journal of Family Psychology</em>, 11(3), 361-366.
            </li>
            <li>
              Atkins, D. C., Eldridge, K. A., Baucom, D. H. y Christensen, A. (2005).{' '}
              <Ext href="https://doi.org/10.1037/0022-006X.73.1.144">Infidelity and behavioral couple therapy: optimism in the face of betrayal</Ext>. <em>Journal of Consulting and Clinical Psychology</em>, 73(1), 144-150.
            </li>
            <li>
              Marín, R. A., Christensen, A. y Atkins, D. C. (2014).{' '}
              <Ext href="https://doi.org/10.1037/cfp0000012">Infidelity and behavioral couple therapy: relationship outcomes over 5 years following therapy</Ext>. <em>Couple and Family Psychology: Research and Practice</em>, 3(1), 1-12.
            </li>
            <li>
              Gordon, K. C., Baucom, D. H. y Snyder, D. K. (2004).{' '}
              <Ext href="https://pubmed.ncbi.nlm.nih.gov/15114949/">An integrative intervention for promoting recovery from extramarital affairs</Ext>. <em>Journal of Marital and Family Therapy</em>, 30(2), 213-231.
            </li>
            <li>
              Whisman, M. A. (2016).{' '}
              <Ext href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4919212/">Discovery of a partner affair and major depressive episode in a probability sample of married or cohabiting adults</Ext>. <em>Family Process</em>, 55(4), 713-723.
            </li>
          </ul>
        </section>

        {/* Internal links */}
        <section className="mt-12 border-t border-slate-100 pt-10">
          <h2 className="text-base font-bold text-slate-900 mb-5">Artículos relacionados</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <a href="/blog/terapia-de-pareja-como-funciona" className={CARD}>
              <div className={CARD_TITLE}>Terapia de pareja en Santiago: cómo funciona y qué esperar</div>
              <div className="text-[13px] text-teal-600">Leer →</div>
            </a>
            <a href="/blog/que-es-un-sexologo-cuando-consultar" className={CARD}>
              <div className={CARD_TITLE}>Qué es un sexólogo y cuándo conviene consultar</div>
              <div className="text-[13px] text-teal-600">Leer →</div>
            </a>
          </div>
        </section>

        <div className="mt-12 bg-slate-900 rounded-[14px] p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Atención profesional, confidencial y sin prejuicios</h2>
          <p className="text-slate-400 text-sm mb-5">
            Primera consulta presencial en Ñuñoa, Santiago u online para todo Chile.
          </p>
          <SchedulingLink className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold text-sm no-underline hover:bg-teal-700 transition-colors">
            Agendar primera consulta
          </SchedulingLink>
        </div>
      </main>
    </>
  );
}
