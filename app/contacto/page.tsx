import Header from "@/components/header"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import type { Metadata } from "next"
import styles from "./contacto.module.css"

export const metadata: Metadata = {
  title: "Contacto | Dental — ArtSite",
  description: "Contáctanos para agendar tu cita o resolver tus dudas.",
}

export default function ContactoPage() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1>Contáctanos</h1>
        <p className={styles.intro}>
          Estamos aquí para ayudarte. Comunícate con nosotros por cualquier consulta o para agendar tu cita.
        </p>

        <div className={styles.grid}>
          <div>
            <ContactForm />
          </div>

          <div className={styles.info}>
            <div className={styles.infoItem}>
              <h3>Ubicación</h3>
              <p>
                Calle Principal 123
                <br />
                Santiago Centro
                <br />
                Región Metropolitana
              </p>
            </div>

            <div className={styles.infoItem}>
              <h3>Teléfono</h3>
              <p>
                <a href="tel:+56958678410">+56 9 5867 8410</a>
              </p>
            </div>

            <div className={styles.infoItem}>
              <h3>Email</h3>
              <p>
                <a href="mailto:info@artsite.cl">info@artsite.cl</a>
              </p>
            </div>

            <div className={styles.infoItem}>
              <h3>Horario de Atención</h3>
              <p>
                Lunes a Viernes: 9:00 - 19:00
                <br />
                Sábados: 10:00 - 14:00
                <br />
                Domingos: Cerrado
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
