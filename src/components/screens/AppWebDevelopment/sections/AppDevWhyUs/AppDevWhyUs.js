import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import { APP_DEV_WHY_US } from "@/constants/appDevData";
import styles from "./AppDevWhyUs.module.scss";

export default function AppDevWhyUs() {
  return (
    <section className={styles.section}>
      <Container className={styles.container}>
        <div className={styles.splitLayout}>
          <div className={styles.stickyCol} data-aos="fade-right">
            <SectionHeader
              subtitle={APP_DEV_WHY_US.eyebrow}
              title={APP_DEV_WHY_US.title}
              description={APP_DEV_WHY_US.description}
              variant="light"
              alignment="left"
              className={styles.header}
            />
            <Link href="/contact" className={styles.ctaBtn}>
              Schedule a Free Consultation{" "}
              <i className="caseicon-long-arrow-right" />
            </Link>
          </div>

          <div className={styles.listCol}>
            {APP_DEV_WHY_US.items.map((item, idx) => (
              <div
                key={item.title}
                className={styles.featureRow}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
              >
                <div className={styles.iconCircle}>
                  <i className={item.icon} />
                </div>
                <div className={styles.featureContent}>
                  <span className={styles.featureNum}>0{idx + 1}</span>
                  <h3 className={styles.featureTitle}>{item.title}</h3>
                  <p className={styles.featureDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
