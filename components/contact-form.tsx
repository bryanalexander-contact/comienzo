"use client"

import type React from "react"

import { useState } from "react"
import styles from "./contact-form.module.css"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
  })

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, type, value } = e.target
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus("success")
        setMessage("Mensaje enviado con éxito. Nos contactaremos pronto.")
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          consent: false,
        })
      } else {
        setStatus("error")
        setMessage(data.message || "Error al enviar el mensaje.")
      }
    } catch (error) {
      setStatus("error")
      setMessage("Error al enviar el mensaje. Intenta de nuevo.")
      console.error("Form error:", error)
    }

    setTimeout(() => setStatus("idle"), 5000)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.group}>
        <label htmlFor="name">Nombre</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="phone">Teléfono</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="message">Mensaje</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          aria-required="true"
        />
      </div>

      <div className={styles.checkboxGroup}>
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
          aria-required="true"
        />
        <label htmlFor="consent">Acepto la política de privacidad y términos de servicio</label>
      </div>

      {message && (
        <div className={`${styles.message} ${styles[status]}`} role="alert">
          {message}
        </div>
      )}

      <button type="submit" disabled={status === "loading"} className={styles.button}>
        {status === "loading" ? "Enviando..." : "Enviar Mensaje"}
      </button>
    </form>
  )
}
