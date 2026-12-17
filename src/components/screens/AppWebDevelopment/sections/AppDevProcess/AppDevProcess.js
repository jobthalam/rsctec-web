import React from "react";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import { APP_DEV_PROCESS } from "@/constants/appDevData";
import styles from "./AppDevProcess.module.scss";

export default function AppDevProcess() {
  return (
    <section id="process" className={styles.section}>
      <Container className={styles.container}>
        <SectionHeader
          subtitle={APP_DEV_PROCESS.eyebrow}
          title={APP_DEV_PROCESS.title}
          description={APP_DEV_PROCESS.description}
          variant="light"
          alignment="center"
          className={styles.header}
        />

        <div className={styles.timelineWrap} data-aos="fade-up">
          <div className={styles.trackLine} aria-hidden="true" />
          <ol className={styles.stepsList}>
            {APP_DEV_PROCESS.steps.map((step, idx) => (
              <li
                key={step.step}
                className={styles.stepItem}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
              >
                <div className={styles.nodeRow}>
                  <span className={styles.stepNode}>{step.step}</span>
                </div>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
