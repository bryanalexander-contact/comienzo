import Header from "@/components/header"
import Footer from "@/components/footer"
import type { Metadata } from "next"
import styles from "./privacy.module.css"

export const metadata: Metadata = {
  title: "Política de Privacidad | Dental — ArtSite",
  description: "Política de privacidad de Dental — ArtSite",
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <article className={styles.container}>
        <h1>Política de Privacidad</h1>
        <p className={styles.lastUpdated}>Última actualización: {new Date().toLocaleDateString("es-CL")}</p>

        <section className={styles.section}>
          <h2>1. Información que Recopilamos</h2>
          <p>
            En Dental — ArtSite, recopilamos información personal que usted nos proporciona voluntariamente a través de
            nuestro sitio web, incluyendo:
          </p>
          <ul>
            <li>Nombre completo</li>
            <li>Correo electrónico</li>
            <li>Número de teléfono</li>
            <li>Mensajes y consultas</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>2. Uso de la Información</h2>
          <p>Utilizamos la información recopilada para:</p>
          <ul>
            <li>Responder a sus consultas y solicitudes</li>
            <li>Agendar y confirmar citas</li>
            <li>Mejorar nuestros servicios</li>
            <li>Enviar comunicaciones relevantes (con su consentimiento)</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. Protección de Datos</h2>
          <p>
            Nos comprometemos a proteger su información personal mediante medidas de seguridad técnicas y
            organizacionales apropiadas. Todos los datos se almacenan de forma segura y solo son accesibles por personal
            autorizado.
          </p>
        </section>

        <section className={styles.section}>
          <h2>4. Derechos del Usuario</h2>
          <p>Usted tiene derecho a:</p>
          <ul>
            <li>Acceder a su información personal</li>
            <li>Solicitar la corrección de datos inexactos</li>
            <li>Solicitar la eliminación de sus datos</li>
            <li>Revocar su consentimiento en cualquier momento</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>5. Contacto</h2>
          <p>
            Si tiene preguntas sobre esta política, contáctenos en: <a href="mailto:info@artsite.cl">info@artsite.cl</a>
          </p>
        </section>
      </article>
      <Footer />
    </>
  )
}
