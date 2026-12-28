import Link from "next/link";
import { AnimatedReveal } from "@/components/animated-reveal";
import { siteConfig } from "@/data/portfolio";
import styles from "@/styles/portfolio.module.css";

export function ContactSection() {
  return (
    <section id="contato" className={`${styles.section} ${styles.contactSection}`}>
      <div className={styles.container}>
        <AnimatedReveal className={styles.contactPanel}>
          <div className={styles.contactTopline}>
            <span>05 / Contato</span>
            <span>E-commerce, tecnologia e carreira</span>
          </div>
          <div className={styles.contactCopy}>
            <h2 className={styles.contactTitle}>Vamos conversar<br />sobre <span className={styles.noBreak}>e-commerce.</span></h2>
            <p className={styles.contactText}>
              Quer trocar uma ideia sobre lojas virtuais, plataformas ou algum
              projeto daqui? Me chama no WhatsApp ou por e-mail.
            </p>
          </div>
          <div className={styles.contactActions}>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactPrimaryLink}
            >
              Conversar no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${siteConfig.contactEmail}`} className={styles.contactEmail}>
              {siteConfig.contactEmail}
            </a>
            <Link href="/portfolio" className={styles.contactArchiveLink}>Ver arquivo de projetos</Link>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
