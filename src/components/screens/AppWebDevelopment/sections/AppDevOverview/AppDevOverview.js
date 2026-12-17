import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import ExpandOnView from "@/components/common/ExpandOnView/ExpandOnView";
import { APP_DEV_OVERVIEW } from "@/constants/appDevData";
import styles from "./AppDevOverview.module.scss";

export default function AppDevOverview() {
  return (
    <section className={styles.section}>
      <Container className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.visualCol}>
            <div className={styles.imageStack}>
              <ExpandOnView
                direction="left"
                duration={850}
                className={styles.mainImgCard}
              >
                <Image
                  src={APP_DEV_OVERVIEW.mainImage}
                  alt="Custom Application and Web Engineering"
                  width={480}
                  height={360}
                  className={styles.stackImg}
                />
                <div className={styles.statBadge}>
                  <span className={styles.statTitle}>
                    {APP_DEV_OVERVIEW.badgeTitle}
                  </span>
                  <span className={styles.statLabel}>
                    {APP_DEV_OVERVIEW.badgeText}
                  </span>
                </div>
              </ExpandOnView>

              <div
                className={styles.overlapImgCard}
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <Image
                  src={APP_DEV_OVERVIEW.overlapImage}
                  alt="Enterprise Software Security Architecture"
                  width={320}
                  height={240}
                  className={styles.stackImg}
                />
              </div>
            </div>
          </div>

          <div className={styles.contentCol} data-aos="fade-left">
            <SectionHeader
              subtitle={APP_DEV_OVERVIEW.eyebrow}
              title={APP_DEV_OVERVIEW.title}
              variant="light"
              alignment="left"
              className={styles.header}
            />

            <div className={styles.paragraphs}>
              {APP_DEV_OVERVIEW.paragraphs.map((text, idx) => (
                <p key={idx} className={styles.paragraph}>
                  {text}
                </p>
              ))}
            </div>

            <ul className={styles.highlights}>
              {APP_DEV_OVERVIEW.highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <span className={styles.checkIcon}>
                    <i className="fas fa-check" />
                  </span>
                  <span className={styles.highlightText}>{item}</span>
                </li>
              ))}
            </ul>

            <div className={styles.btnRow}>
              <Link href={APP_DEV_OVERVIEW.ctaHref} className={styles.primaryBtn}>
                {APP_DEV_OVERVIEW.ctaLabel}{" "}
                <i className="caseicon-long-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
