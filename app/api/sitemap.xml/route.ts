import { NextResponse } from "next/server"

async function fetchPosts() {
  try {
    const res = await fetch("http://artsite.local/wp-json/wp/v2/posts", {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    return await res.json()
  } catch {
    return []
  }
}

async function fetchGallery() {
  try {
    const res = await fetch("http://artsite.local/wp-json/wp/v2/galeria", {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    return await res.json()
  } catch {
    return []
  }
}

export async function GET() {
  const baseUrl = process.env.SITE_URL || "https://yourdomain.com"
  const posts = await fetchPosts()
  const gallery = await fetchGallery()

  const staticPages = [
    { url: "/", priority: 1.0, changefreq: "weekly" },
    { url: "/nosotros", priority: 0.8, changefreq: "monthly" },
    { url: "/servicios", priority: 0.8, changefreq: "monthly" },
    { url: "/galeria", priority: 0.9, changefreq: "weekly" },
    { url: "/blog", priority: 0.9, changefreq: "weekly" },
    { url: "/contacto", priority: 0.7, changefreq: "monthly" },
  ]

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'

  staticPages.forEach((page) => {
    xml += "  <url>\n"
    xml += `    <loc>${baseUrl}${page.url}</loc>\n`
    xml += `    <lastmod>${new Date().toISOString()}</lastmod>\n`
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`
    xml += `    <priority>${page.priority}</priority>\n`
    xml += "  </url>\n"
  })

  posts.forEach((post: any) => {
    xml += "  <url>\n"
    xml += `    <loc>${baseUrl}/blog/${post.slug}</loc>\n`
    xml += `    <lastmod>${new Date(post.modified).toISOString()}</lastmod>\n`
    xml += `    <changefreq>weekly</changefreq>\n`
    xml += `    <priority>0.8</priority>\n`
    xml += "  </url>\n"
  })

  gallery.forEach((item: any) => {
    xml += "  <url>\n"
    xml += `    <loc>${baseUrl}/galeria/${item.slug}</loc>\n`
    xml += `    <lastmod>${new Date(item.modified).toISOString()}</lastmod>\n`
    xml += `    <changefreq>monthly</changefreq>\n`
    xml += `    <priority>0.7</priority>\n`
    xml += "  </url>\n"
  })

  xml += "</urlset>"

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  })
}
