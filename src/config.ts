export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavLink {
  label: string
  targetId: string
}

export interface NavigationConfig {
  brandMark: string
  links: NavLink[]
}

export interface HeroConfig {
  wordmarkText: string
  eyebrow: string
  titleLine1: string
  titleLine2: string
  descriptionLine1: string
  descriptionLine2: string
  ctaText: string
  ctaTargetId: string
}

export interface PhilosophyConfig {
  eyebrow: string
  title: string
  body: string
  rollingWords: string[]
}

export interface ProjectMeta {
  label: string
  value: string
}

export interface ProjectData {
  id: string
  title: string
  location: string
  year: string
  image: string
  subtitle: string
  meta: ProjectMeta[]
  paragraphs: string[]
}

export interface GalleryConfig {
  sectionLabel: string
  title: string
  projects: ProjectData[]
}

export interface MediumItem {
  cn: string
  en: string
  description: string
}

export interface MediumsConfig {
  sectionLabel: string
  items: MediumItem[]
}

export interface FooterEntry {
  text: string
  href?: string
}

export interface FooterColumn {
  heading: string
  entries: FooterEntry[]
}

export interface FooterConfig {
  visionText: string
  brandName: string
  columns: FooterColumn[]
  copyright: string
  videoPath: string
}

export interface ProjectDetailConfig {
  backLabel: string
}

export const siteConfig: SiteConfig = {
  language: "es",
  siteTitle: "IQ Innovación Cuántica | Tecnología de Alto Nivel",
  siteDescription: "Soluciones tecnológicas enterprise para empresas y gobierno. Desarrollo de software, consultoría, outsourcing e importación tecnológica en Bolivia.",
}

export const navigationConfig: NavigationConfig = {
  brandMark: "IQ",
  links: [
    { label: "Inicio", targetId: "hero-section" },
    { label: "Nosotros", targetId: "philosophy" },
    { label: "Servicios", targetId: "gallery" },
    { label: "Industrias", targetId: "industries" },
    { label: "Capacidades", targetId: "mediums" },
    { label: "Contacto", targetId: "contact" },
  ],
}

export const heroConfig: HeroConfig = {
  wordmarkText: "IQ",
  eyebrow: "INNOVACIÓN TECNOLÓGICA",
  titleLine1: "Innovación",
  titleLine2: "Quántica",
  descriptionLine1: "Soluciones enterprise para empresas",
  descriptionLine2: "y gobierno en Bolivia.",
  ctaText: "Consultar",
  ctaTargetId: "philosophy",
}

export const philosophyConfig: PhilosophyConfig = {
  eyebrow: "SOBRE NOSOTROS",
  title: "Quiénes somos",
  body: "Empresa boliviana líder en soluciones tecnológicas avanzadas. Desarrollamos software, electrónica y sistemas integrados para clientes enterprise y gobierno.",
  rollingWords: ["INNOVACIÓN", "EXCELENCIA", "CONFIANZA", "FUTURO", "TECNOLOGÍA", "RESULTADOS"],
}

export const galleryConfig: GalleryConfig = {
  sectionLabel: "SERVICIOS / 004",
  title: "Nuestras líneas",
  projects: [
    {
      id: "001",
      title: "Software",
      location: "Tech",
      year: "2024",
      image: "images/project-1.jpg",
      subtitle: "Desarrollo tecnológico integral a medida",
      meta: [
        { label: "TIPO", value: "Desarrollo tecnológico" },
        { label: "ÁREA", value: "Software y sistemas" },
        { label: "CLIENTE", value: "Enterprise / Gobierno" },
      ],
      paragraphs: [
        "Desarrollamos soluciones tecnológicas a medida: software enterprise, sistemas embebidos, electrónica y telecomunicaciones. Integramos hardware y software para crear productos robustos y escalables.",
        "Nuestro stack incluye desarrollo web y móvil, cloud computing, IoT, y sistemas críticos para aeronaves y vehículos. Trabajamos con metodologías ágiles y estándares internacionales de calidad.",
        "Desde la conceptualización hasta el despliegue, acompañamos a nuestros clientes en cada etapa del ciclo de vida del producto. Entregamos valor tangible y medible.",
      ],
    },
    {
      id: "002",
      title: "Negocio",
      location: "Business",
      year: "2024",
      image: "images/project-2.jpg",
      subtitle: "Consultoría tecnológica y estratégica",
      meta: [
        { label: "TIPO", value: "Consultoría integral" },
        { label: "ÁREA", value: "Tecnología y gestión" },
        { label: "CLIENTE", value: "Empresas e industria" },
      ],
      paragraphs: [
        "Ofrecemos consultoría tecnológica y de negocio para organizaciones que buscan transformarse digitalmente. Analizamos procesos, identificamos oportunidades y diseñamos hojas de ruta claras.",
        "Realizamos estudios de factibilidad, dirección técnica de proyectos y acompañamiento estratégico. Nuestro enfoque combina visión técnica con objetivos de negocio concretos y medibles.",
        "Trabajamos con empresas privadas, instituciones gubernamentales y organizaciones internacionales. Adaptamos cada solución al contexto regulatorio y operativo de Bolivia.",
      ],
    },
    {
      id: "003",
      title: "Procesos",
      location: "Global",
      year: "2024",
      image: "images/project-3.jpg",
      subtitle: "Externalización de servicios tecnológicos",
      meta: [
        { label: "TIPO", value: "Outsourcing" },
        { label: "ÁREA", value: "Procesos y servicios IT" },
        { label: "CLIENTE", value: "Multinacionales" },
      ],
      paragraphs: [
        "Externalizamos procesos de negocio y servicios tecnológicos para que las empresas se concentren en su core. Desde soporte IT hasta equipos de desarrollo dedicados.",
        "Nuestros equipos especializados se integran como una extensión de su organización. Ofrecemos capacitación continua, gestión de calidad y reportes de desempeño transparentes.",
        "Modelos flexibles: nearshore, offshore y onsite. Adaptamos la externalización a sus necesidades presupuestarias, operativas y de cumplimiento normativo.",
      ],
    },
    {
      id: "004",
      title: "Equipos",
      location: "Logistics",
      year: "2024",
      image: "images/project-4.jpg",
      subtitle: "Importación de tecnología de primer nivel",
      meta: [
        { label: "TIPO", value: "Importación" },
        { label: "ÁREA", value: "Equipos e insumos" },
        { label: "CLIENTE", value: "Industria y gobierno" },
      ],
      paragraphs: [
        "Importamos y comercializamos equipos, maquinaria e insumos tecnológicos de primer nivel. Gestión integral: sourcing, logística internacional, aduana y entrega final.",
        "Trabajamos con fabricantes líderes mundiales para traer tecnología de vanguardia a Bolivia. Desde servidores enterprise hasta componentes electrónicos especializados.",
        "Soporte post-venta, garantía internacional y mantenimiento incluidos. Facilitamos la adopción tecnológica sin fronteras, reduciendo tiempos y costos de importación.",
      ],
    },
  ],
}

export const mediumsConfig: MediumsConfig = {
  sectionLabel: "STACK TECH",
  items: [
    {
      cn: "Soft",
      en: "SOFTWARE",
      description: "Desarrollo de aplicaciones enterprise, móviles, cloud y sistemas embebidos. Arquitecturas escalables, seguras y de alto rendimiento.",
    },
    {
      cn: "Hard",
      en: "ELECTRÓNICA",
      description: "Diseño de circuitos, prototipado, PCBs y sistemas embebidos. Hardware a medida para aplicaciones críticas e industriales.",
    },
    {
      cn: "Comms",
      en: "TELECOMUNICACIONES",
      description: "Redes, conectividad, infraestructura de comunicaciones y sistemas de transmisión de datos. Soluciones robustas y de baja latencia.",
    },
    {
      cn: "Syst",
      en: "INTEGRACIÓN",
      description: "Sistemas integrados multiplataforma: vehículos, aeronaves, industriales. IoT, automatización y control en tiempo real.",
    },
  ],
}

export const footerConfig: FooterConfig = {
  visionText: "Nuestra visión es posicionar a Bolivia como referente tecnológico en Latinoamérica, impulsando la innovación cuántica y digital en cada sector productivo del país.",
  brandName: "IQ",
  columns: [
    {
      heading: "SERVICIOS",
      entries: [
        { text: "Software", href: "#gallery" },
        { text: "Consultoría", href: "#gallery" },
        { text: "Outsourcing", href: "#gallery" },
        { text: "Importación", href: "#gallery" },
      ],
    },
    {
      heading: "EMPRESA",
      entries: [
        { text: "Sobre nosotros", href: "#philosophy" },
        { text: "Industrias", href: "#industries" },
        { text: "Capacidades", href: "#mediums" },
        { text: "Contacto", href: "#contact" },
      ],
    },
    {
      heading: "CONTACTO",
      entries: [
        { text: "contacto@iqquantica.bo" },
        { text: "La Paz, Bolivia" },
        { text: "+591 2 XXX XXXX" },
      ],
    },
  ],
  copyright: "© 2024 IQ Innovación Cuántica SRL. Todos los derechos reservados.",
  videoPath: "",
}

export const projectDetailConfig: ProjectDetailConfig = {
  backLabel: "← Volver",
}

export function getProjectById(id: string): ProjectData | undefined {
  return galleryConfig.projects.find((p) => p.id === id)
}
