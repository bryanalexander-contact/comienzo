import Header from "@/components/header"
import Footer from "@/components/footer"
import ServiceCard from "@/components/service-card"
import type { Metadata } from "next"
import styles from "./servicios.module.css"

export const metadata: Metadata = {
  title: "Servicios | Dental — ArtSite",
  description: "Conoce nuestros servicios: ortodoncia, implantes dentales y estética dental.",
}

const services = [
  {
    title: "Ortodoncia",
    description:
      "Tratamientos personalizados para alinear tu sonrisa con tecnología moderna. Ofrecemos brackets tradicionales y alineadores transparentes.",
    details:
      "La ortodoncia es la especialidad que se encarga de corregir la posición de los dientes y las anomalías de la mordida.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
  {
    title: "Implantes Dentales",
    description:
      "Soluciones permanentes y naturales para dientes faltantes. Recupera tu sonrisa con implantes de última generación.",
    details: "Los implantes dentales son la opción más moderna y duradera para reemplazar dientes perdidos.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
  {
    title: "Estética Dental",
    description:
      "Mejora la apariencia de tu sonrisa con nuestros tratamientos estéticos. Blanqueamiento, carillas y más.",
    details: "Ofrecemos soluciones estéticas que mejoran la apariencia de tu sonrisa sin comprometer la salud dental.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <path d="M20 2c9.94 0 18 8.06 18 18s-8.06 18-18 18S2 29.94 2 20 10.06 2 20 2zm0 4c-7.73 0-14 6.27-14 14s6.27 14 14 14 14-6.27 14-14-6.27-14-14-14z" />
      </svg>
    ),
  },
]

export default function ServiciosPage() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1>Nuestros Servicios</h1>
        <p className={styles.intro}>Ofrecemos una amplia gama de servicios dentales para toda la familia.</p>

        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.title} className={styles.serviceItem}>
              <ServiceCard {...service} />
              <p className={styles.serviceDetails}>{service.details}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
