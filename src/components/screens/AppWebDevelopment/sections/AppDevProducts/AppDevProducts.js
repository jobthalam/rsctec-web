import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import { APP_DEV_PRODUCTS } from "@/constants/appDevData";
import styles from "./AppDevProducts.module.scss";

export default function AppDevProducts() {
  return (
    <section id="projects" className={styles.section}>
      <Container className={styles.container}>
        <SectionHeader
          subtitle={APP_DEV_PRODUCTS.eyebrow}
          title={APP_DEV_PRODUCTS.title}
          description={APP_DEV_PRODUCTS.description}
          variant="dark"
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
                <div className={styles.titleBlock}>
                  <span className={styles.tag}>{item.tag}</span>
                  <h3 className={styles.rowTitle}>{item.title}</h3>
                </div>
              </div>

              <p className={styles.rowDesc}>{item.desc}</p>

              <div className={styles.actionCol}>
                <Link href="/contact" className={styles.actionLink}>
                  Request Demo <i className="caseicon-long-arrow-right" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
