import React from "react";
import Image from "next/image";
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
                  alt={APP_DEV_OVERVIEW.title}
                  width={480}
                  height={360}
                  className={styles.stackImg}
                />
              </ExpandOnView>

              <div
                className={styles.overlapImgCard}
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <Image
                  src={APP_DEV_OVERVIEW.overlapImage}
                  alt={APP_DEV_OVERVIEW.title}
                  width={320}
                  height={240}
                  className={styles.stackImg}
                />
              </div>
            </div>
          </div>

          <div className={styles.contentCol} data-aos="fade-left">
            <SectionHeader
              title={APP_DEV_OVERVIEW.title}
              variant="light"
              alignment="left"
              className={styles.header}
            />
            <p className={styles.paragraph}>{APP_DEV_OVERVIEW.paragraph}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
