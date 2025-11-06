import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"
import styles from "./gallery-item.module.css"

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getGalleryItem(slug: string) {
  try {
    const res = await fetch(`http://artsite.local/wp-json/wp/v2/galeria?slug=${slug}&_embed`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data[0] || null
  } catch (error) {
    console.error("Error fetching gallery item:", error)
    return null
  }
}

async function getAllGallerySlugs() {
  try {
    const res = await fetch("http://artsite.local/wp-json/wp/v2/galeria", {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const data = await res.json()
    return data.map((item: any) => item.slug)
  } catch {
    return []
  }
}

export async function generateStaticParams() {
  const slugs = await getAllGallerySlugs()
  return slugs.map((slug: string) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const item = await getGalleryItem(slug)

  if (!item) {
    return { title: "Galería no encontrada" }
  }

  return {
    title: `${item.title.rendered} | Dental — ArtSite`,
    description: `Galería dental: ${item.title.rendered}`,
    openGraph: {
      title: item.title.rendered,
      type: "website",
      images: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url
        ? [{ url: item._embedded["wp:featuredmedia"][0].source_url }]
        : [],
    },
  }
}

export default async function GalleryItemPage({ params }: PageProps) {
  const { slug } = await params
  const item = await getGalleryItem(slug)

  if (!item) {
    return (
      <>
        <Header />
        <div className={styles.notFound}>
          <h1>Galería no encontrada</h1>
          <Link href="/galeria">Volver a la galería</Link>
        </div>
        <Footer />
      </>
    )
  }

  const imageUrl = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url
  const categoryName = item._embedded?.["wp:term"]?.[0]?.[0]?.name || "Sin categoría"

  // Generate JSON-LD schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: item.title.rendered,
    url: imageUrl,
    datePublished: item.date,
    description: item.title.rendered,
  }

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/galeria">Galería</Link>
          <span>/</span>
          <span>{item.title.rendered}</span>
        </div>

        <div className={styles.header}>
          <h1>{item.title.rendered}</h1>
          <p className={styles.category}>{categoryName}</p>
          <p className={styles.date}>{new Date(item.date).toLocaleDateString("es-CL")}</p>
        </div>

        {imageUrl && (
          <div className={styles.imageContainer}>
            <img src={imageUrl || "/placeholder.svg"} alt={item.title.rendered} className={styles.image} />
          </div>
        )}

        <div className={styles.content}>
          {item.content?.rendered && <div dangerouslySetInnerHTML={{ __html: item.content.rendered }} />}
        </div>

        <div className={styles.cta}>
          <Link
            href="https://wa.me/56958678410?text=Hola%20quiero%20más%20información%20sobre%20este%20servicio"
            target="_blank"
            className={styles.ctaButton}
          >
            Solicitar Información
          </Link>
        </div>
      </article>
      <Footer />
    </>
  )
}
