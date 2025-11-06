"use client"

import Link from "next/link"
import styles from "./footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          <div className={styles.column}>
            <h3>Dental — ArtSite</h3>
            <p>Clínica dental especializada en ortodoncia, implantes y estética.</p>
          </div>

          <div className={styles.column}>
            <h4>Navegación</h4>
            <ul>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li>
                <Link href="/nosotros">Nosotros</Link>
              </li>
              <li>
                <Link href="/servicios">Servicios</Link>
              </li>
              <li>
                <Link href="/galeria">Galería</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Contacto</h4>
            <p>
              Email: <a href="mailto:info@artsite.cl">info@artsite.cl</a>
            </p>
            <p>
              Teléfono: <a href="tel:+56958678410">+56 9 5867 8410</a>
            </p>
            <p>Santiago Centro, Chile</p>
          </div>

          <div className={styles.column}>
            <h4>Síguenos</h4>
            <ul>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p>&copy; 2025 Dental — ArtSite. Todos los derechos reservados.</p>
          <ul>
            <li>
              <Link href="/privacidad">Política de Privacidad</Link>
            </li>
            <li>
              <Link href="/terminos">Términos de Servicio</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
