// Fuente única de verdad de las páginas de servicio.
// La usa el sitemap dinámico (app/sitemap.ts).
// Al crear una página de servicio nueva (app/<slug>/page.tsx), añade aquí su entrada
// para que aparezca automáticamente en el sitemap.
// Cuando cambie el contenido de una página (texto, FAQ o datos estructurados), actualiza su
// lastModified: el deploy avisa a Bing (IndexNow) solo de las URLs cuya fecha cambió.

export interface ServicePage {
  slug: string;
  name: string;
  lastModified: string; // ISO (YYYY-MM-DD)
}

export const servicePages: ServicePage[] = [
  { slug: 'terapia-individual', name: 'Terapia individual', lastModified: '2026-06-18' },
  { slug: 'terapia-de-pareja', name: 'Terapia de pareja', lastModified: '2026-12-17' },
  { slug: 'terapia-sexual', name: 'Terapia sexual', lastModified: '2026-12-17' },
  { slug: 'terapia-adolescentes', name: 'Terapia para adolescentes', lastModified: '2026-07-22' },
];
