import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"
import DOMPurify from "isomorphic-dompurify"
import styles from "./blog-post.module.css"

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getBlogPost(slug: string) {
  try {
    const res = await fetch(`http://artsite.local/wp-json/wp/v2/posts?slug=${slug}&_embed`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data[0] || null
  } catch (error) {
    console.error("Error fetching blog post:", error)
    return null
  }
}

async function getAllBlogSlugs() {
  try {
    const res = await fetch("http://artsite.local/wp-json/wp/v2/posts", {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const data = await res.json()
    return data.map((post: any) => post.slug)
  } catch {
    return []
  }
}

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs()
  return slugs.map((slug: string) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: "Artículo no encontrado" }
  }

  return {
    title: `${post.title.rendered} | Dental — ArtSite`,
    description: post.excerpt.rendered.replace(/<[^>]*>/g, "").substring(0, 160),
    openGraph: {
      title: post.title.rendered,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url
        ? [{ url: post._embedded["wp:featuredmedia"][0].source_url }]
        : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return (
      <>
        <Header />
        <div className={styles.notFound}>
          <h1>Artículo no encontrado</h1>
          <Link href="/blog">Volver al blog</Link>
        </div>
        <Footer />
      </>
    )
  }

  const sanitizedContent = DOMPurify.sanitize(post.content.rendered)
  const imageUrl = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url
  const author = post._embedded?.["author"]?.[0]?.name || "Dental ArtSite"

  // Generate JSON-LD schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title.rendered,
    description: post.excerpt.rendered.replace(/<[^>]*>/g, ""),
    image: imageUrl,
    datePublished: post.date,
    dateModified: post.modified,
    author: {
      "@type": "Person",
      name: author,
    },
  }

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/blog">Blog</Link>
          <span>/</span>
          <span>{post.title.rendered}</span>
        </div>

        <header className={styles.header}>
          <h1>{post.title.rendered}</h1>
          <div className={styles.meta}>
            <span className={styles.author}>Por {author}</span>
            <span className={styles.date}>
              {new Date(post.date).toLocaleDateString("es-CL", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </header>

        {imageUrl && (
          <div className={styles.imageContainer}>
            <img src={imageUrl || "/placeholder.svg"} alt={post.title.rendered} />
          </div>
        )}

        <div className={styles.content} dangerouslySetInnerHTML={{ __html: sanitizedContent }} />

        <div className={styles.footer}>
          <Link href="/blog" className={styles.backLink}>
            ← Volver a todos los artículos
          </Link>
        </div>
      </article>
      <Footer />
    </>
  )
}
