import React from "react";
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
              title={APP_DEV_WHY_US.title}
              variant="dark"
              alignment="left"
              className={styles.header}
            />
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
