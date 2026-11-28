export type CategoryId = 'planeacion' | 'ejecucion' | 'evaluacion';

export type ResourceKind =
  | 'video'
  | 'audio'
  | 'pdf'
  | 'image'
  | 'image-link'
  | 'embed'
  | 'link';

export interface ResourceItem {
  id: string;
  category: CategoryId;
  title: string;
  formatLabel: string;
  platformLabel: string;
  description: string;
  kind: ResourceKind;
  mediaUrl?: string;
  embedUrl?: string;
  externalUrl?: string;
  actionLabel?: string;
  keywords: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  number: string;
  name: string;
  summary: string;
  formatsPreview: string;
  accent: 'blue' | 'orange' | 'mixed';
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'planeacion',
    number: '01',
    name: 'Planeación',
    summary:
      'Asistentes, cuadernos de prompts y guías audiovisuales para diseñar clases, retos y presentaciones.',
    formatsPreview: 'Videos, presentación y asistentes',
    accent: 'blue',
  },
  {
    id: 'ejecucion',
    number: '02',
    name: 'Ejecución',
    summary:
      'Podcasts, fichas didácticas y espacios interactivos para dinamizar el debate y la argumentación en el aula.',
    formatsPreview: 'Podcasts, catálogo PDF y cuadernos',
    accent: 'orange',
  },
  {
    id: 'evaluacion',
    number: '03',
    name: 'Evaluación',
    summary:
      'Infografías prácticas, una Skill de Gemini y un taller para diseñar instrumentos y criterios de evaluación.',
    formatsPreview: 'Infografías, Skill y taller',
    accent: 'mixed',
  },
];

export const RESOURCES: ResourceItem[] = [
  // ── 01. PLANEACIÓN (5 recursos) ───────────────────────────────────────────
  {
    id: 'plan-video-abr',
    category: 'planeacion',
    title: 'Diseñando el Aprendizaje Basado en Retos (ABR)',
    formatLabel: 'Video explicativo',
    platformLabel: 'Reproducción integrada',
    description:
      'Recorrido por los cuatro pilares del ABR: fundamentos, planificación del reto, ejecución en el aula y evaluación del proceso.',
    kind: 'video',
    mediaUrl: '/assets/aistudio/Dise_ando_el_ABR_eadc3617.mp4',
    keywords: ['abr', 'retos', 'aprendizaje basado en retos', 'diseño', 'metodología', 'video', 'planeación'],
  },
  {
    id: 'plan-gem',
    category: 'planeacion',
    title: 'Agente Gem para planeación docente',
    formatLabel: 'Asistente conversacional',
    platformLabel: 'Google Gemini',
    description:
      'Asistente especializado en Gemini para estructurar objetivos, actividades, tiempos y estrategias didácticas antes de clase.',
    kind: 'link',
    externalUrl:
      'https://gemini.google.com/gem/1VcafhXnmNEcCRCd9hzOBu9d66bv9teVY?usp=sharing',
    actionLabel: 'Abrir agente en Gemini',
    keywords: ['gem', 'agente', 'chat', 'gemini', 'asistente', 'planeación', 'clases'],
  },
  {
    id: 'plan-cuaderno-prompts',
    category: 'planeacion',
    title: 'Cuaderno de prompts para planear',
    formatLabel: 'Cuaderno de estudio',
    platformLabel: 'Google Notebook',
    description:
      'Colección organizada de instrucciones y plantillas listas para adaptar a distintas materias, grados y secuencias didácticas.',
    kind: 'link',
    externalUrl:
      'https://notebook.google.com/notebook/3346e783-4031-4ca3-b0fb-3ec4c128fb86?authuser=2',
    actionLabel: 'Abrir cuaderno',
    keywords: ['prompts', 'cuaderno', 'notebook', 'plantillas', 'planeación'],
  },
  {
    id: 'plan-gamma-presentacion',
    category: 'planeacion',
    title: 'Crear presentaciones con IA sin empezar desde cero',
    formatLabel: 'Presentación interactiva',
    platformLabel: 'Gamma',
    description:
      'Guía visual sobre cómo redactar buenas peticiones, elegir herramientas y editar diapositivas claras sin partir de una hoja en blanco.',
    kind: 'embed',
    embedUrl: 'https://gamma.app/embed/on5kqyptfx3p9co',
    externalUrl:
      'https://gamma.app/docs/Crear-presentaciones-con-IA-sin-empezar-desde-cero-on5kqyptfx3p9co',
    actionLabel: 'Abrir en Gamma',
    keywords: ['gamma', 'presentaciones', 'diapositivas', 'chalkie', 'diseño', 'planeación'],
  },
  {
    id: 'plan-video-presentaciones',
    category: 'planeacion',
    title: 'Cómo crear presentaciones con IA (Gamma y Chalkie)',
    formatLabel: 'Video tutorial',
    platformLabel: 'Reproducción integrada',
    description:
      'Paso a paso en video para generar, revisar y ajustar diapositivas educativas utilizando Gamma y Chalkie.',
    kind: 'video',
    mediaUrl:
      '/assets/aistudio/WhatsApp_Video_2026-11-23_at_4.34.43_PM_d45d22e8.mp4',
    keywords: ['video', 'presentaciones', 'gamma', 'chalkie', 'diapositivas', 'planeación'],
  },

  // ── 02. EJECUCIÓN (6 recursos) ────────────────────────────────────────────
  {
    id: 'ejec-podcast-interlocutor',
    category: 'ejecucion',
    title: 'La IA como interlocutor pedagógico: aprender a debatir',
    formatLabel: 'Podcast educativo',
    platformLabel: 'Audio integrado',
    description:
      'Estrategia en seis pasos para usar la IA como contraparte crítica y fortalecer el debate fundamentado en clase.',
    kind: 'audio',
    mediaUrl:
      '/assets/aistudio/La_IA_como_interlocutor_pedag_gico__aprender_a_debatir_con_la_inteligencia_artificial_17bf1d39.mp3',
    keywords: ['podcast', 'audio', 'debate', 'interlocutor', 'pensamiento crítico', 'ejecución'],
  },
  {
    id: 'ejec-podcast-argumentar',
    category: 'ejecucion',
    title: 'El arte de argumentar: construir, defender y sustentar ideas',
    formatLabel: 'Podcast educativo',
    platformLabel: 'Audio integrado',
    description:
      'Guía en cinco pasos para pasar de la opinión al argumento con evidencias y preparar sustentaciones orales con apoyo de IA.',
    kind: 'audio',
    mediaUrl:
      '/assets/aistudio/El_arte_de_argumentar__construir__defender_y_sustentar_nuestras_ideas_2538be93.mp3',
    keywords: ['podcast', 'audio', 'argumentación', 'sustentación', 'oralidad', 'ejecución'],
  },
  {
    id: 'ejec-pdf-fichas',
    category: 'ejecucion',
    title: 'Catálogo de 10 fichas didácticas: la IA en el aula',
    formatLabel: 'Documento PDF',
    platformLabel: 'Visor integrado',
    description:
      'Diez actividades listas para implementar en clase sobre debate, sustentación oral y revisión crítica de respuestas generadas por IA.',
    kind: 'pdf',
    mediaUrl:
      '/assets/aistudio/Cat_logo_de_10_fichas_did_cticas__la_IA_en_el_aula__1__5577d8d1.pdf',
    actionLabel: 'Abrir PDF completo',
    keywords: ['pdf', 'fichas', 'catálogo', 'actividades', 'debate', 'prompts', 'ejecución'],
  },
  {
    id: 'ejec-notebooklm-1',
    category: 'ejecucion',
    title: 'Cuaderno de estrategias para la ejecución en el aula',
    formatLabel: 'Recurso interactivo',
    platformLabel: 'NotebookLM',
    description:
      'Espacio de consulta y síntesis en NotebookLM para acompañar las dinámicas participativas durante el desarrollo de la clase.',
    kind: 'link',
    externalUrl: 'https://notebooklm.link.google/X8RuK1WjLwL5',
    actionLabel: 'Abrir en NotebookLM',
    keywords: ['notebooklm', 'cuaderno', 'estrategias', 'aula', 'ejecución'],
  },
  {
    id: 'ejec-gemini-share',
    category: 'ejecucion',
    title: 'Guía práctica compartida para el desarrollo de clase',
    formatLabel: 'Conversación guiada',
    platformLabel: 'Google Gemini',
    description:
      'Recurso compartido en Gemini con ejemplos y orientaciones prácticas para mediar el uso de la IA con estudiantes.',
    kind: 'link',
    externalUrl: 'https://share.gemini.google/5n2l9h34Wu0T',
    actionLabel: 'Abrir en Gemini',
    keywords: ['gemini', 'guía', 'conversación', 'aula', 'ejecución'],
  },
  {
    id: 'ejec-notebooklm-2',
    category: 'ejecucion',
    title: 'Cuaderno complementario de mediación docente',
    formatLabel: 'Recurso interactivo',
    platformLabel: 'NotebookLM',
    description:
      'Material de apoyo en NotebookLM para profundizar en actividades activas y acompañamiento en el aula.',
    kind: 'link',
    externalUrl: 'https://notebooklm.link.google/yHsomtD0eKBD',
    actionLabel: 'Abrir en NotebookLM',
    keywords: ['notebooklm', 'mediación', 'cuaderno', 'recursos', 'ejecución'],
  },

  // ── 03. EVALUACIÓN (3 bloques integrados con las 2 imágenes + Skill + Taller) ─
  {
    id: 'eval-infografia-guia',
    category: 'evaluacion',
    title: 'Evaluación con IA: guía paso a paso para docentes',
    formatLabel: 'Infografía',
    platformLabel: 'Imagen integrada',
    description:
      'Síntesis visual en cuatro pasos: definir el objetivo curricular, diseñar la estructura, aplicar un prompt estructurado y calibrar con criterio docente.',
    kind: 'image',
    mediaUrl:
      '/assets/aistudio/WhatsApp_Image_2026-11-21_at_8.33.14_PM__1__b61963c9.jpeg',
    keywords: ['infografía', 'imagen', 'rúbrica', 'prompt', 'paso a paso', 'evaluación'],
  },
  {
    id: 'eval-skill-evaluador',
    category: 'evaluacion',
    title: 'Skill de Gemini (@evaluador-pedagogico) e infografía de uso',
    formatLabel: 'Skill + Infografía de uso',
    platformLabel: 'Google Gemini',
    description:
      'Herramienta especializada para crear rúbricas y cuestionarios en Gemini, acompañada de su guía rápida de instalación y activación paso a paso.',
    kind: 'image-link',
    mediaUrl:
      '/assets/aistudio/WhatsApp_Image_2026-11-21_at_8.33.14_PM_adf85270.jpeg',
    externalUrl:
      'https://gemini.google.com/customize/skills/d/1q6PCdxTcEzWdOzqwp5me8tGRpHjUub4m?usp=sharing',
    actionLabel: 'Abrir Skill en Gemini',
    keywords: ['skill', 'gemini', 'evaluador pedagógico', 'rúbrica', 'quiz', 'cuestionario', 'infografía', 'evaluación'],
  },
  {
    id: 'eval-taller',
    category: 'evaluacion',
    title: 'Taller práctico: evaluar con inteligencia artificial',
    formatLabel: 'Taller interactivo',
    platformLabel: 'Google Sites',
    description:
      'Espacio formativo completo con ejercicios y orientaciones prácticas para integrar la IA de manera ética y rigurosa en la evaluación.',
    kind: 'embed',
    embedUrl:
      'https://sites.google.com/view/taller-ia-para-la-evaluacion/full-page-embed?authuser=1',
    externalUrl:
      'https://sites.google.com/view/taller-ia-para-la-evaluacion/full-page-embed?authuser=1',
    actionLabel: 'Abrir taller en nueva pestaña',
    keywords: ['taller', 'evaluar', 'sites', 'práctica', 'instrumentos', 'evaluación'],
  },
];

export function getResourcesByCategory(category: CategoryId): ResourceItem[] {
  return RESOURCES.filter((item) => item.category === category);
}

export function getCategoryMeta(category: CategoryId): CategoryMeta {
  return CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];
}
