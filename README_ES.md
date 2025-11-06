# Dental — ArtSite

Clínica dental profesional con integración a WordPress local. Construido con Next.js 16, CSS Modules y optimizaciones de SEO/performance.

## 🚀 Características

- ✅ Integración con WordPress API (http://artsite.local)
- ✅ Galería filtrable por categorías
- ✅ Blog con artículos dinámicos  
- ✅ Formulario de contacto con SendGrid
- ✅ WhatsApp y Chatling integration
- ✅ SEO avanzado (JSON-LD, sitemap dinámico, robots.txt)
- ✅ Service Worker con offline support
- ✅ CSS Modules + variables CSS
- ✅ Animaciones on-scroll con IntersectionObserver
- ✅ Responsive design mobile-first
- ✅ WCAG AA accesibilidad
- ✅ Security headers

## 📋 Prerequisitos

- Node.js 18+ y npm/yarn
- WordPress local en http://artsite.local
- Plugin Pods para custom post types (opcional)

## 🔧 Instalación

### 1. Clonar y configurar

\`\`\`bash
git clone <repo-url> dental-artsite
cd dental-artsite
npm install
\`\`\`

### 2. Configurar WordPress local

Asegúrate que WordPress esté corriendo en \`http://artsite.local\` con:
- REST API habilitada (por defecto en WP 4.7+)
- Plugin Pods instalado y configurado con post type "galeria"
- CORS habilitado para localhost:3000

**Para habilitar CORS, añade a wp-config.php o functions.php:**

\`\`\`php
add_action('rest_api_init', function() {
  header('Access-Control-Allow-Origin: http://localhost:3000');
  header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
  header('Access-Control-Allow-Credentials: true');
});
\`\`\`

### 3. Configurar variables de entorno

Copia \`.env.local.example\` a \`.env.local\`:

\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Edita \`.env.local\`:

\`\`\`env
WORDPRESS_API_URL=http://artsite.local
SENDGRID_API_KEY=your-sendgrid-api-key-here
CONTACT_EMAIL=your-email@example.com
SITE_URL=http://localhost:3000
\`\`\`

### 4. Ejecutar en desarrollo

\`\`\`bash
npm run dev
\`\`\`

Abre http://localhost:3000 en tu navegador.

## 📁 Estructura del Proyecto

\`\`\`
dental-artsite/
├── app/
│   ├── layout.tsx              # Layout raíz con SW registro
│   ├── page.tsx                # Home con hero y secciones
│   ├── globals.css             # Variables CSS y estilos globales
│   ├── page.module.css         # Estilos del home
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   ├── blog.module.css
│   │   └── [slug]/
│   │       ├── page.tsx        # Single post con JSON-LD
│   │       └── blog-post.module.css
│   ├── galeria/
│   │   ├── page.tsx            # Gallery listing con filtros
│   │   ├── galeria.module.css
│   │   └── [slug]/
│   │       ├── page.tsx        # Single gallery item
│   │       └── gallery-item.module.css
│   ├── nosotros/               # About page
│   ├── servicios/              # Services page
│   ├── contacto/               # Contact page
│   ├── privacy/                # Privacy policy
│   ├── terminos/               # Terms of service
│   ├── api/
│   │   ├── contact/route.ts    # Contact form endpoint
│   │   ├── sitemap.xml/route.ts
│   │   └── robots.txt/route.ts
│   └── middleware.ts           # Security headers
├── components/
│   ├── header.tsx              # Sticky navbar
│   ├── footer.tsx              # Footer
│   ├── hero.tsx                # Hero section
│   ├── service-card.tsx        # Service cards
│   ├── contact-form.tsx        # Contact form
│   ├── whatsapp-button.tsx     # WhatsApp button
│   └── *.module.css            # Scoped styles
├── hooks/
│   └── use-in-view-animate.ts  # IntersectionObserver hook
├── styles/
│   └── globals.css             # Global variables y base styles
├── public/
│   └── sw.js                   # Service Worker
├── next.config.mjs             # Next.js config
├── tsconfig.json
├── package.json
└── README.md / README_ES.md
\`\`\`

## 🌐 Rutas Disponibles

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio |
| `/nosotros` | Acerca de nosotros |
| `/servicios` | Nuestros servicios |
| `/galeria` | Galería filtrable |
| `/galeria/[slug]` | Detalle de galería |
| `/blog` | Blog listado |
| `/blog/[slug]` | Artículo individual |
| `/contacto` | Formulario de contacto |
| `/privacy` | Política de privacidad |
| `/terminos` | Términos de servicio |
| `/api/contact` | Endpoint de contacto |
| `/api/sitemap.xml` | XML sitemap |
| `/api/robots.txt` | Robots.txt |

## 🚀 Despliegue en Vercel

### 1. Preparar repositorio

\`\`\`bash
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

### 2. Conectar a Vercel

- Ve a [vercel.com](https://vercel.com)
- Importa tu repositorio de GitHub
- Selecciona este proyecto

### 3. Configurar variables de entorno

En el dashboard de Vercel, añade:

\`\`\`
WORDPRESS_API_URL=https://tu-wordpress.com
SENDGRID_API_KEY=your-sendgrid-key
CONTACT_EMAIL=contact@tudominio.com
SITE_URL=https://tu-dominio.vercel.app
\`\`\`

### 4. Deploy

Vercel desplegará automáticamente en cada push a main. Usa \`git push\` para desplegar.

## ⚙️ Configuración Avanzada

### Actualizar WordPress URL para producción

En \`app/page.tsx\`, \`app/blog/page.tsx\`, etc., cambia:

De:
\`\`\`typescript
const res = await fetch('http://artsite.local/wp-json/wp/v2/posts', ...)
\`\`\`

A:
\`\`\`typescript
const res = await fetch(\`\${process.env.WORDPRESS_API_URL}/wp-json/wp/v2/posts\`, ...)
\`\`\`

### Optimización de imágenes

El proyecto usa \`next/image\` con optimizaciones automáticas. En desarrollo, \`images.unoptimized: true\` está habilitado.

### Caché ISR

- Posts y galerías: Revalidación cada 3600s (1 hora)
- Otras rutas: Revalidación cada 60s

Para cambiar, edita el parámetro \`revalidate\` en los fetch calls.

## 🔒 Seguridad

- Headers de seguridad implementados vía middleware
- Sanitización de inputs en formularios
- Rate limiting en API /contact
- HTTPS required para Service Worker
- Variables de entorno no expuestas al cliente (excepto prefijo NEXT_PUBLIC_)

## 📊 SEO

### Implemented:
- ✅ JSON-LD LocalBusiness schema (home)
- ✅ JSON-LD Article schema (blog posts)
- ✅ JSON-LD ImageObject schema (gallery items)
- ✅ Meta tags dinámicas (title, description, OG)
- ✅ Sitemap dinámico
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ hreflang (es-CL)

### Para optimizar:
1. Envía sitemap a Google Search Console
2. Vincula tu dominio en GSC
3. Monitorea posicionamiento con Google Search Console
4. Optimiza imágenes con herramientas como TinyPNG
5. Utiliza Lighthouse para auditorías

## 🎨 Personalización

### Colores
Edita variables en \`styles/globals.css\`:

\`\`\`css
--color-primary: #2d5a7b;
--color-accent: #e8b4a8;
\`\`\`

### Tipografía
Fuentes preconectadas en \`app/layout.tsx\`. Modifica el URL de Google Fonts.

### Contenido
- Home: \`app/page.tsx\`
- Páginas estáticas: \`app/[nombre]/page.tsx\`
- Componentes: \`components/\`

## 🐛 Troubleshooting

### "Failed to fetch from artsite.local"
- Verifica que WordPress está corriendo
- Comprueba \`http://artsite.local/wp-json\` en navegador
- Habilita CORS en WordPress

### Formulario no envía emails
- Verifica \`SENDGRID_API_KEY\` en Vercel
- En dev: mira consola para logs
- Confirma \`CONTACT_EMAIL\` configurado

### Imágenes no cargan
- Verifica que las imágenes en WordPress están publicadas
- Comprueba \`images.domains\` en next.config.mjs
- En dev: \`unoptimized: true\` está habilitado

### Service Worker no funciona
- Requiere HTTPS en producción
- Chrome DevTools → Application → Service Workers
- Verifica \`public/sw.js\` existe

## 📦 Dependencias principales

- **Next.js 16** - Framework React
- **React 19.2** - Librería UI
- **TailwindCSS v4** - Utilidades CSS (opcional, no usado)
- **CSS Modules** - Estilos locales
- **isomorphic-dompurify** - Sanitización HTML
- **SendGrid** - Email service

## 📄 Licencia

MIT

## 👨‍💼 Soporte

Para soporte, contacta a: [info@artsite.cl](mailto:info@artsite.cl)

---

**Última actualización:** Noviembre 2025
\`\`\`
