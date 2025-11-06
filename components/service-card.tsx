"use client"

import type React from "react"

import styles from "./service-card.module.css"

interface ServiceCardProps {
  title: string
  description: string
  icon: React.ReactNode
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}
