"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import styles from "./galeria.module.css"

interface GalleryItem {
  id: number
  slug: string
  title: { rendered: string }
  _embedded: any
}

export default function GaleriaPage() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>([])
  const [categories, setCategories] = useState<Array<{ id: number; name: string }>>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all gallery items
        const galleryRes = await fetch("http://artsite.local/wp-json/wp/v2/galeria?_embed")
        const galleryData = await galleryRes.json()
        setItems(galleryData)
        setFilteredItems(galleryData)

        // Fetch categories
        const catRes = await fetch("http://artsite.local/wp-json/wp/v2/categories")
        const catData = await catRes.json()
        setCategories(catData)
      } catch (error) {
        console.error("Error fetching gallery:", error)
      }
    }

    fetchData()
  }, [])

  const handleFilterChange = async (categoryId: string) => {
    setSelectedCategory(categoryId)

    if (categoryId === "all") {
      setFilteredItems(items)
    } else {
      try {
        const res = await fetch(`http://artsite.local/wp-json/wp/v2/galeria?categories=${categoryId}&_embed`)
        const data = await res.json()
        setFilteredItems(data)
      } catch (error) {
        console.error("Error filtering gallery:", error)
      }
    }
  }

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Galería</h1>

        {/* Filter Buttons */}
        <div className={styles.filterButtons}>
          <button
            className={`${styles.filterBtn} ${selectedCategory === "all" ? styles.active : ""}`}
            onClick={() => handleFilterChange("all")}
          >
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.filterBtn} ${selectedCategory === cat.id.toString() ? styles.active : ""}`}
              onClick={() => handleFilterChange(cat.id.toString())}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <Link key={item.id} href={`/galeria/${item.slug}`} className={styles.galleryItem}>
              {item._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
                <img
                  src={item._embedded["wp:featuredmedia"][0].source_url || "/placeholder.svg"}
                  alt={item.title.rendered}
                  loading="lazy"
                />
              )}
              <div className={styles.overlay}>
                <h3>{item.title.rendered}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
