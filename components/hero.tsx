"use client"

import { useInViewAnimate } from "@/hooks/use-in-view-animate"
import styles from "./hero.module.css"
import Link from "next/link"
import Image from "next/image"

interface HeroProps {
  title: string
  subtitle: string
  ctaText?: string
  ctaLink?: string
  imageSrc?: string
}

export default function Hero({
  title,
  subtitle,
  ctaText = "Pedir Cita",
  ctaLink = "https://wa.me/56958678410?text=Hola%20quiero%20información",
  imageSrc,
}: HeroProps) {
  const ref = useInViewAnimate()

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content} data-stagger>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          <Link href={ctaLink} className={styles.cta} target="_blank">
            {ctaText}
          </Link>
        </div>

        {imageSrc && (
          <div className={styles.imageWrapper} data-stagger>
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={title}
              width={500}
              height={500}
              priority
              className={styles.image}
            />
          </div>
        )}
      </div>
    </section>
  )
}
