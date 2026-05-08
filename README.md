# IQ Innovación Cuántica — Sitio Web Corporativo

Sitio web corporativo de **IQ Innovación Cuántica SRL**, empresa boliviana especializada en soluciones tecnológicas enterprise para empresas y gobierno. Single Page Application (SPA) con fondo animado de shader fluido, navegación inmersiva y secciones editoriales.

**Producción:** [https://iq.com.bo](https://iq.com.bo)

---

## Tabla de Contenidos

- [Características](#características)
- [Stack Tecnológico](#stack-tecnológico)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Scripts Disponibles](#scripts-disponibles)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Configuración de Contenido](#configuración-de-contenido)
- [Recursos Estáticos](#recursos-estáticos)
- [Sistema de Diseño](#sistema-de-diseño)
- [Despliegue](#despliegue)
- [Solución de Problemas](#solución-de-problemas)
- [Licencia](#licencia)

---

## Características

- **Fondo fluido WebGL persistente** — shader Three.js compartido entre Hero, Filosofía y Galería.
- **Scroll suave global** con Lenis (`lerp: 0.05`).
- **Animaciones reactivas al scroll** — anillo 3D rodante con skew y motion-blur impulsado por GSAP ScrollTrigger.
- **Galería de proyectos asimétrica** con stagger vertical y página de detalle editorial.
- **Glosario de capacidades** con efecto gooey SVG en hover.
- **Footer ambiental** con video opcional de fondo.
- **Optimización de rendimiento** — `IntersectionObserver` pausa el render del shader fuera de vista.
- **Internacionalización-ready** — todo el contenido editable en un único archivo de configuración.

---

## Stack Tecnológico

### Core
- **React 19** — biblioteca UI con hooks y concurrent rendering.
- **TypeScript 5.9** — tipado estático.
- **Vite 7** — build tool y dev server.

### UI / Estilos
- **Tailwind CSS 3.4** — utility-first styling.
- **shadcn/ui** + **Radix UI** — componentes accesibles sin estilos.
- **Lucide React** — iconografía.

### Animación / Gráficos
- **Three.js** — shader fluido WebGL.
- **GSAP** + **ScrollTrigger** — animaciones de scroll.
- **Lenis** — smooth scroll.

### Formularios y Validación
- **react-hook-form** — gestión de formularios.
- **Zod** — esquemas de validación.

### Utilidades
- **date-fns** — manipulación de fechas.
- **clsx** + **tailwind-merge** — composición de clases CSS.
- **Sonner** — notificaciones toast.

---

## Requisitos Previos

- **Node.js** ≥ 20.x
- **npm** ≥ 10.x (o pnpm / yarn equivalentes)
- Navegador moderno con soporte para WebGL2

---

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd iqweb

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El servidor de desarrollo se abrirá por defecto en `http://localhost:5173`.

---

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con HMR (Hot Module Replacement). |
| `npm run build` | Build de producción (TypeScript + Vite) en `dist/`. |
| `npm run preview` | Sirve el build de producción localmente para QA. |
| `npm run lint` | Ejecuta ESLint sobre todo el código. |

---

## Estructura del Proyecto

```
iqweb/
├── public/                       # Recursos estáticos servidos tal cual
│   ├── images/                   # Imágenes de proyectos
│   └── videos/                   # Videos ambientales (opcional)
├── src/
│   ├── main.tsx                  # Punto de entrada React
│   ├── App.tsx                   # Composición de secciones
│   ├── config.ts                 # Contenido editable (UNICO archivo a tocar)
│   ├── index.css                 # Estilos globales / variables Tailwind
│   ├── components/
│   │   ├── FluidBackground.tsx   # Shader Three.js compartido
│   │   ├── Navigation.tsx        # Barra de navegación fija
│   │   └── ui/                   # Componentes shadcn/ui
│   ├── sections/
│   │   ├── HeroField.tsx
│   │   ├── PhilosophyCarousel.tsx
│   │   ├── ImmersiveGallery.tsx
│   │   ├── IndustriesSection.tsx
│   │   ├── MediumsGlossary.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   └── ProjectDetail.tsx     # Vista de detalle de proyecto
│   ├── hooks/
│   │   └── use-mobile.ts
│   └── lib/
│       └── utils.ts              # Helpers (cn, etc.)
├── index.html                    # HTML root
├── vite.config.ts                # Configuración de Vite
├── tailwind.config.js            # Configuración de Tailwind
├── tsconfig.json                 # Configuración de TypeScript
└── package.json
```

---

## Configuración de Contenido

**Todo el contenido editable vive en [`src/config.ts`](src/config.ts).** No modifiques los componentes a menos que estés corrigiendo un bug real.

### Objetos de configuración

| Objeto | Propósito |
|--------|-----------|
| `siteConfig` | Idioma, título y descripción meta del sitio. |
| `navigationConfig` | Marca y enlaces del menú. |
| `heroConfig` | Sección Hero (wordmark, título, CTA). |
| `philosophyConfig` | Sección Filosofía + palabras del anillo 3D. |
| `galleryConfig` | Lista de servicios/proyectos con detalle editorial. |
| `mediumsConfig` | Capacidades técnicas (stack/tecnologías). |
| `footerConfig` | Visión, columnas de enlaces y copyright. |
| `projectDetailConfig` | Etiquetas de la página de detalle. |

### Ejemplo: agregar un proyecto a la galería

```ts
// src/config.ts
export const galleryConfig: GalleryConfig = {
  sectionLabel: "SERVICIOS / 005",
  title: "Nuestras líneas",
  projects: [
    {
      id: "005",
      title: "Cloud",
      location: "Infrastructure",
      year: "2026",
      image: "images/project-5.jpg",
      subtitle: "Infraestructura cloud-native",
      meta: [
        { label: "TIPO", value: "Cloud computing" },
        { label: "ÁREA", value: "DevOps / SRE" },
      ],
      paragraphs: [
        "Migramos y operamos infraestructura en AWS, Azure y GCP...",
      ],
    },
  ],
};
```

### Restricciones de tipografía

Las restricciones de longitud de cada campo (caracteres máximos por línea, número de items recomendados, etc.) están documentadas en [`info.md`](info.md). Respetarlas evita romper el layout.

---

## Recursos Estáticos

Las rutas son relativas a `public/`.

### Imágenes

- **Proyectos:** `public/images/project-N.jpg`
- **Aspect ratio recomendado:** 1024×1536 (portrait)
- **Formato:** JPG/WebP optimizado, paleta oscura/editorial recomendada

### Videos (opcional)

- **Footer:** `public/videos/footer.mp4`
- **Duración:** ≤ 5 segundos, en loop, silencioso
- **Tamaño:** mantener bajo (se renderiza al 15% de opacidad)

---

## Sistema de Diseño

### Paleta de colores

| Token | Valor | Uso |
|-------|-------|-----|
| Base oscura | `#050A0F` | Fondo principal de secciones sólidas |
| Marfil sobre oscuro | `#EDE8E4` | Texto sobre `#050A0F` |
| Cyan accent | `#30B0D0` | Detalles y acentos |
| Texto sobre shader | `#FFFFFF` | + `text-shadow: 0 2px 24px rgba(0,0,0,0.45)` |

### Tipografía

Cargada desde Google Fonts en [`index.html`](index.html):

- **Display serif:** Noto Serif SC
- **Body sans:** Noto Sans SC

Ambas familias soportan CJK + Latin.

### Animaciones clave

- **Shader fluido** persistente entre primeras 3 secciones (Hero, Filosofía, Galería).
- **`IntersectionObserver`** pausa el render del shader cuando sale del viewport.
- **GSAP ScrollTrigger scrub** controla el anillo 3D rodante con skew + blur reactivos a la velocidad.
- **Lenis** suaviza el scroll global (`lerp: 0.05`).
- **Filtro SVG gooey** en filas del glosario al hacer hover.

---

## Despliegue

El proyecto se despliega como **sitio estático** (no requiere Node.js en producción).

### Generar build de producción

```bash
npm run build
```

Esto produce la carpeta `dist/` con:

```
dist/
├── index.html
└── assets/
    ├── index-[hash].css
    └── index-[hash].js
```

### Despliegue en Hostinger (hosting compartido)

1. Sube el contenido de `dist/` a `public_html/` vía File Manager o FTP.
2. Asegúrate de que las carpetas `images/` y `videos/` también estén en `public_html/`.
3. Crea un `.htaccess` en `public_html/` con el siguiente contenido:

```apache
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/jpeg "access plus 6 months"
  ExpiresByType image/png "access plus 6 months"
  ExpiresByType video/mp4 "access plus 6 months"
  ExpiresByHeaderType text/html "access plus 0 seconds"
</IfModule>
```

> El `.htaccess` resuelve el routing del SPA (refrescos en rutas internas), habilita compresión gzip y configura caché de assets.

### Configuración de Vite

`vite.config.ts` define `base: './'` para que el build use rutas relativas, compatible con cualquier subcarpeta de hosting.

---

## Solución de Problemas

### El sitio sigue mostrando contenido viejo después del despliegue

**Causa:** caché del servidor LiteSpeed de Hostinger.

**Solución:**
1. hPanel → **Cache Manager** → **Purge All**.
2. Probar en navegador incógnito.
3. Si persiste, agregar `?v=N` a la URL para forzar invalidación.

### El refresh en una ruta interna devuelve 404

**Causa:** el archivo `.htaccess` no está presente o no tiene las reglas de SPA.

**Solución:** verificar que `public_html/.htaccess` existe y contiene el bloque `RewriteEngine On` mostrado arriba.

### El shader no se renderiza

**Causa:** navegador sin soporte WebGL2 o GPU bloqueada.

**Solución:** verificar `chrome://gpu` (Chrome) o `about:support` (Firefox). En navegadores muy antiguos el shader degrada a fondo sólido.

### Bundle grande (advertencia de Vite)

El warning `chunks larger than 500 kB` es esperado: Three.js + GSAP + Radix UI suman peso. El bundle gzipped queda en ~250 KB, aceptable para el caso de uso. Si se necesita optimizar:

- Code-splitting de Three.js con `React.lazy`.
- `manualChunks` en `rollupOptions` para separar vendor.

---

## Licencia

© 2024 IQ Innovación Cuántica SRL. Todos los derechos reservados.

Uso interno y comercial autorizado únicamente para IQ Innovación Cuántica SRL y sus subsidiarias.
