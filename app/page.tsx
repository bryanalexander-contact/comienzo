import Header from "@/components/header"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import ServiceCard from "@/components/service-card"
import ContactForm from "@/components/contact-form"
import WhatsAppButton from "@/components/whatsapp-button"
import type { Metadata } from "next"
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Dental — ArtSite | Clínica Dental Profesional",
  description: "Especialistas en ortodoncia, implantes y estética dental. Servicio de calidad en Santiago Centro.",
  keywords: "dentista, ortodoncia, implantes, estética dental, Santiago",
  openGraph: {
    title: "Dental — ArtSite",
    description: "Clínica dental especializada en servicios profesionales.",
    type: "website",
  },
}

const mockGalleryItems = [
  {
    id: 1,
    title: "Tratamiento Ortodoncia Exitoso",
    image: "/dental-before-after-orthodontics.jpg",
  },
  {
    id: 2,
    title: "Implante Dental Natural",
    image: "/dental-implant-procedure.jpg",
  },
  {
    id: 3,
    title: "Sonrisa Transformada",
    image: "/smile-makeover-dental.jpg",
  },
  {
    id: 4,
    title: "Blanqueamiento Dental",
    image: "/teeth-whitening-treatment.jpg",
  },
  {
    id: 5,
    title: "Carillas de Porcelana",
    image: "/porcelain-veneers-dental.jpg",
  },
  {
    id: 6,
    title: "Restauración Completa",
    image: "/complete-dental-restoration.jpg",
  },
]

const mockBlogPosts = [
  {
    id: 1,
    title: "Guía Completa: Cuidados Post-Implante Dental",
    excerpt:
      "Descubre los cuidados esenciales después de colocarte un implante dental. Conoce los pasos a seguir para asegurar una recuperación exitosa.",
    date: "2025-01-15",
  },
  {
    id: 2,
    title: "Ortodoncia Digital: El Futuro del Tratamiento",
    excerpt:
      "Explora cómo la tecnología digital ha revolucionado los tratamientos de ortodoncia. Resultados más rápidos y precisos que nunca.",
    date: "2025-01-10",
  },
  {
    id: 3,
    title: "5 Mitos sobre la Estética Dental Desmentidos",
    excerpt:
      "Aclaramos los mitos más comunes sobre los tratamientos estéticos dentales. Descubre la verdad sobre blanqueamientos y carillas.",
    date: "2025-01-05",
  },
]

async function getGalleryItems() {
  return mockGalleryItems
}

async function getBlogPosts() {
  return mockBlogPosts
}

const services = [
  {
    title: "Ortodoncia",
    description: "Tratamientos personalizados para alinear tu sonrisa con tecnología moderna.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
  {
    title: "Implantes",
    description: "Soluciones permanentes y naturales para dientes faltantes.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
  {
    title: "Estética Dental",
    description: "Mejora la apariencia de tu sonrisa con nuestros tratamientos estéticos.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
]

const LocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://yourdomain.com/#organization",
  name: "Dental — ArtSite",
  description: "Clínica dental especializada en ortodoncia, implantes y estética dental",
  url: "https://yourdomain.com",
  telephone: "+56958678410",
  email: "info@artsite.cl",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Principal 123",
    addressLocality: "Santiago Centro",
    addressRegion: "Región Metropolitana",
    postalCode: "",
    addressCountry: "CL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  priceRange: "$$",
  sameAs: ["https://facebook.com", "https://instagram.com"],
}

export default async function Home() {
  const galleryItems = await getGalleryItems()
  const blogPosts = await getBlogPosts()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LocalBusinessSchema) }} />
      <Header />
      <Hero
        title="Tu Sonrisa Perfecta Está Aquí"
        subtitle="Clínica dental especializada en ortodoncia, implantes y estética dental. Contamos con profesionales certificados listos para brindarte la mejor atención."
        imageSrc="/sonrisa-perfecta-dental.jpg"
      />

      {/* Sobre Nosotros */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Sobre Nosotros</h2>
          <p>
            Con más de 15 años de experiencia, Dental — ArtSite se ha posicionado como líder en servicios dentales en
            Santiago. Nuestro equipo de profesionales altamente calificados se dedica a proporcionar tratamientos de
            excelencia, usando tecnología de punta y manteniendo los más altos estándares de higiene.
          </p>
        </div>
      </section>

      {/* Servicios */}
      <section className={`${styles.section} ${styles.serviceSection}`}>
        <div className={styles.container}>
          <h2>Nuestros Servicios</h2>
          <div className={styles.serviceGrid}>
            {services.map((service) => (
              <div key={service.title} data-stagger>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      {galleryItems.length > 0 && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2>Galería Destacada</h2>
            <div className={styles.galleryGrid}>
              {galleryItems.slice(0, 6).map((item: any) => (
                <div key={item.id} className={styles.galleryItem} data-stagger>
                  <img src={item.image || "/placeholder.svg"} alt={item.title} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog */}
      {blogPosts.length > 0 && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2>Últimos Artículos</h2>
            <div className={styles.blogGrid}>
              {blogPosts.slice(0, 3).map((post: any) => (
                <article key={post.id} className={styles.blogCard} data-stagger>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className={styles.date}>{new Date(post.date).toLocaleDateString("es-CL")}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contacto */}
      <section className={`${styles.section} ${styles.contactSection}`}>
        <div className={styles.container}>
          <h2>Contáctanos</h2>
          <div className={styles.contactGrid}>
            <div>
              <ContactForm />
            </div>
            <div className={styles.mapContainer}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.5895038635236!2d-70.65342!3d-33.44382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9629a17a8c8c8c8d%3A0x1234567890ab!2sSantiago%20Centro!5e0!3m2!1ses!2scl!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: "var(--radius-lg)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Ubicación de nuestra clínica"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}
