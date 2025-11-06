import Header from "@/components/header"
import Footer from "@/components/footer"
import type { Metadata } from "next"
import styles from "./terminos.module.css"

export const metadata: Metadata = {
  title: "Términos de Servicio | Dental — ArtSite",
  description: "Términos de servicio de Dental — ArtSite",
}

export default function TerminosPage() {
  return (
    <>
      <Header />
      <article className={styles.container}>
        <h1>Términos de Servicio</h1>
        <p className={styles.lastUpdated}>Última actualización: {new Date().toLocaleDateString("es-CL")}</p>

        <section className={styles.section}>
          <h2>1. Aceptación de Términos</h2>
          <p>
            Al acceder y utilizar este sitio web, usted acepta estar vinculado por estos términos y condiciones. Si no
            acepta estos términos, no utilice este sitio.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Uso Permitido</h2>
          <p>
            Usted se compromete a utilizar este sitio web solo para propósitos legítimos y de conformidad con todas las
            leyes y regulaciones aplicables. Se prohíbe:
          </p>
          <ul>
            <li>Usar el sitio de manera ilegal o no autorizada</li>
            <li>Interferir con las operaciones del sitio</li>
            <li>Transmitir malware o código malicioso</li>
            <li>Recopilar información personal de otros usuarios</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. Descargo de Responsabilidad</h2>
          <p>
            Este sitio web se proporciona "tal como está" sin garantías de ningún tipo. No garantizamos la precisión,
            integridad o actualidad del contenido. Dental — ArtSite no es responsable de daños indirectos derivados del
            uso de este sitio.
          </p>
        </section>

        <section className={styles.section}>
          <h2>4. Limitación de Responsabilidad</h2>
          <p>
            En ningún caso Dental — ArtSite será responsable de daños consecuentes, incidentales, especiales o punitivos
            derivados del uso o la imposibilidad de usar este sitio web o los servicios.
          </p>
        </section>

        <section className={styles.section}>
          <h2>5. Cambios en los Términos</h2>
          <p>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos
            inmediatamente después de su publicación en el sitio.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. Contacto</h2>
          <p>
            Si tiene preguntas sobre estos términos, contáctenos en:{" "}
            <a href="mailto:info@artsite.cl">info@artsite.cl</a>
          </p>
        </section>
      </article>
      <Footer />
    </>
  )
}
