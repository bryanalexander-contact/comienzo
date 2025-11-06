import Header from "@/components/header"
import Footer from "@/components/footer"
import type { Metadata } from "next"
import styles from "./nosotros.module.css"

export const metadata: Metadata = {
  title: "Nosotros | Dental — ArtSite",
  description: "Conoce nuestro equipo de profesionales dentales con más de 15 años de experiencia.",
}

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1>Sobre Nosotros</h1>
        <p className={styles.intro}>
          Dental — ArtSite es una clínica dental de referencia en Santiago, comprometida con la excelencia en cada
          tratamiento.
        </p>

        <section className={styles.section}>
          <h2>Nuestra Misión</h2>
          <p>
            Proporcionar servicios dentales de calidad superior, utilizando tecnología de punta y manteniendo los más
            altos estándares de higiene y profesionalismo.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Nuestra Visión</h2>
          <p>
            Ser la clínica dental de referencia en la región, reconocida por la calidad de nuestros tratamientos y la
            satisfacción de nuestros pacientes.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Valores</h2>
          <ul className={styles.values}>
            <li>Excelencia en el servicio</li>
            <li>Compromiso con la salud</li>
            <li>Responsabilidad profesional</li>
            <li>Innovación tecnológica</li>
            <li>Atención humanizada</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Equipo Profesional</h2>
          <p>
            Contamos con un equipo multidisciplinario de odontólogos especializados, higienistas dentales y personal de
            apoyo altamente capacitado. Todos nuestros profesionales cuentan con certificaciones internacionales y se
            mantienen en constante actualización de las últimas técnicas y tecnologías en odontología.
          </p>
        </section>
      </div>
      <Footer />
    </>
  )
}
