import Header from "@/components/header"
import Footer from "@/components/footer"
import type { Metadata } from "next"
import Link from "next/link"
import styles from "./blog.module.css"

export const metadata: Metadata = {
  title: "Blog | Dental — ArtSite",
  description: "Artículos y consejos sobre salud dental, ortodoncia, implantes y estética.",
}

async function getBlogPosts() {
  try {
    const res = await fetch("http://artsite.local/wp-json/wp/v2/posts?_embed", {
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error("Failed to fetch posts")
    return await res.json()
  } catch (error) {
    console.error("Error fetching blog posts:", error)
    return []
  }
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Blog Dental</h1>
        <p className={styles.subtitle}>Consejos y artículos sobre salud dental, tratamientos y cuidados.</p>

        {posts.length > 0 ? (
          <div className={styles.grid}>
            {posts.map((post: any) => (
              <article key={post.id} className={styles.card}>
                <h2>{post.title.rendered}</h2>
                <p className={styles.excerpt}>{post.excerpt.rendered.replace(/<[^>]*>/g, "").substring(0, 200)}...</p>
                <span className={styles.date}>{new Date(post.date).toLocaleDateString("es-CL")}</span>
                <Link href={`/blog/${post.slug}`} className={styles.link}>
                  Leer más →
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p>No hay artículos disponibles en este momento.</p>
        )}
      </div>
      <Footer />
    </>
  )
}
