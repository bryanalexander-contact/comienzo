# Dental — ArtSite

Clínica dental profesional con integración a WordPress local. Construido con Next.js, CSS Modules y optimizaciones de SEO/performance.

## Características

- ✅ Integración con WordPress API (http://artsite.local)
- ✅ Galería filtrable por categorías
- ✅ Blog con artículos dinámicos
- ✅ Formulario de contacto con SendGrid
- ✅ WhatsApp y Chatling integration
- ✅ SEO avanzado (JSON-LD, sitemap, robots.txt)
- ✅ Service Worker con Workbox
- ✅ CSS Modules + variables CSS
- ✅ Animaciones con IntersectionObserver
- ✅ Responsive design
- ✅ WCAG accesibilidad

## Instalación

### 1. Clonar el repositorio
\`\`\`bash
git clone <repo-url>
cd dental-artsite
npm install
\`\`\`

### 2. Configurar WordPress local

Asegúrate de tener WordPress corriendo en `http://artsite.local` con:
- Plugin Pods configurado para "Galería"
- REST API habilitada (incluida por defecto)
- CORS habilitado para `http://localhost:3000`

**Para habilitar CORS en WordPress, añade esto a `wp-config.php` o `functions.php`:**

\`\`\`php
add_action('rest_api_init', function() {
  remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
  add_filter('rest_pre_serve_request', function($value) {
    header('Access-Control-Allow-Origin: http://localhost:3000');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Credentials: true');
    return $value;
  });
}, 15);
\`\`\`

### 3. Variables de entorno

Crea un archivo `.env.local`:

\`\`\`env
SITE_URL=http://localhost:3000
SENDGRID_API_KEY=your-sendgrid-key
CONTACT_EMAIL=contact@artsite.cl
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### 4. Ejecutar en desarrollo

\`\`\`bash
npm run dev
\`\`\`

Abre http://localhost:3000

## Deployment en Vercel

### 1. Conectar repositorio
- Ve a [Vercel](https://vercel.com)
- Conecta tu repositorio de GitHub
- Selecciona este proyecto

### 2. Configurar variables de entorno
En el panel de Vercel, añade:
- `SITE_URL`: Tu dominio en producción
- `SENDGRID_API_KEY`: Tu API key de SendGrid
- `CONTACT_EMAIL`: Email de contacto

### 3. Actualizar dominio de WordPress
Si tienes WordPress en producción, actualiza las URLs en `app/page.tsx`, `app/blog/page.tsx`, etc.:

De: `http://artsite.local/wp-json/...`
A: `https://tu-dominio.com/wp-json/...`

### 4. Desplegar
Vercel desplegará automáticamente en cada push a `main`.

## Estructura del proyecto

\`\`\`
├── app/
│   ├── page.tsx              # Home
│   ├── blog/
│   │   ├── page.tsx          # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx      # Single post
│   ├── galeria/
│   │   ├── page.tsx          # Gallery
│   │   └── [slug]/
│   │       └── page.tsx      # Single gallery item
│   ├── api/
│   │   ├── contact/route.ts  # Contact form endpoint
│   │   ├── sitemap.xml/route.ts
│   │   └── robots.txt/route.ts
│   └── layout.tsx
├── components/
│   ├── header.tsx
│   ├── footer.tsx
│   ├── hero.tsx
│   ├── service-card.tsx
│   ├── contact-form.tsx
│   ├── whatsapp-button.tsx
│   └── *.module.css
├── hooks/
│   └── use-in-view-animate.ts
├── styles/
│   └── globals.css
└── public/
    └── sw.js (Service Worker)
\`\`\`

## Rutas disponibles

- `/` - Home
- `/blog` - Blog listing
- `/blog/[slug]` - Single post
- `/galeria` - Gallery
- `/galeria/[slug]` - Single gallery item
- `/api/contact` - Contact form endpoint
- `/api/sitemap.xml` - XML sitemap
- `/api/robots.txt` - Robots.txt

## Performance

- **ISR**: Revalidación cada 60-3600 segundos
- **Images**: Optimizadas con next/image
- **Service Worker**: Caché offline con Workbox
- **Preconnect**: Fuentes de Google preconectadas
- **Animations**: Respetan prefers-reduced-motion

## SEO

- JSON-LD LocalBusiness, Article, ImageObject
- Meta tags dinámicas
- Sitemap dinámico
- Robots.txt
- Canonical URLs
- hreflang para es-CL

## Accesibilidad

- WCAG AA contrast
- Focus-visible styles
- ARIA labels
- Semantic HTML
- Keyboard navigation
- Screen reader friendly

## Troubleshooting

### Error: "Failed to fetch from artsite.local"
- Asegúrate de que WordPress está corriendo
- Verifica `http://artsite.local/wp-json` en el navegador
- Comprueba que CORS está habilitado

### Formulario no envía emails
- Verifica `SENDGRID_API_KEY` en Vercel
- En desarrollo, mira la consola para logs
- Asegúrate de que `CONTACT_EMAIL` está configurado

### Imágenes no cargan
- Verifica que las imágenes en WordPress están publicadas
- Comprueba `images.domains` en next.config.mjs
- En desarrollo: `unoptimized: true` está habilitado

## Licencia

MIT
