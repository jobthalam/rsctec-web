import React from "react";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import { APP_DEV_PRODUCTS } from "@/constants/appDevData";
import styles from "./AppDevProducts.module.scss";

export default function AppDevProducts() {
  return (
    <section id="projects" className={styles.section}>
      <Container className={styles.container}>
        <SectionHeader
          title={APP_DEV_PRODUCTS.title}
          variant="light"
          alignment="left"
          className={styles.header}
        />

        <div className={styles.rowsWrap}>
          {APP_DEV_PRODUCTS.items.map((item, idx) => (
            <div
              key={item.title}
              className={styles.row}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
            >
              <div className={styles.identityCol}>
                <span className={styles.indexNum}>0{idx + 1}</span>
                <div className={styles.iconBox}>
                  <i className={item.icon} />
                </div>
                <h3 className={styles.rowTitle}>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
