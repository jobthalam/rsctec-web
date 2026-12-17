import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container/Container";
import { APP_DEV_CTA } from "@/constants/appDevData";
import styles from "./AppDevCTA.module.scss";

export default function AppDevCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.watermark} />
      <Container className={styles.container}>
        <div className={styles.contentWrap}>
          <div className={styles.textCol} data-aos="fade-right">
            <h2 className={styles.headline}>{APP_DEV_CTA.headline}</h2>
            <p className={styles.subtext}>{APP_DEV_CTA.subtext}</p>
          </div>
          <div className={styles.btnCol} data-aos="fade-left">
            <Link href={APP_DEV_CTA.primaryHref} className={styles.primaryBtn}>
              {APP_DEV_CTA.primaryLabel}
            </Link>
            <Link
              href={APP_DEV_CTA.secondaryHref}
              className={styles.secondaryBtn}
            >
              {APP_DEV_CTA.secondaryLabel}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
