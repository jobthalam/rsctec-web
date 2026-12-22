"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import { useApp } from "@/context/AppContext";
import { APP_DEV_PRODUCTS } from "@/constants/appDevData";
import styles from "./ProductCard.module.scss";

export default function ProductCard({ item, index }) {
  const { openEnquiryModal } = useApp();
  const isReversed = index % 2 === 1;

  const handleEnquiry = (ctaLabel) => {
    openEnquiryModal(`${item.title} — ${ctaLabel}`);
  };

  return (
    <article
      className={styles.card}
      data-aos="fade-up"
      data-aos-delay={index * 90}
    >
      <div
        className={`${styles.heroBanner} ${isReversed ? styles.reversed : ""}`}
      >
        <div className={styles.heroContent}>
          <div className={styles.titleRow}>
            <span className={styles.iconBox}>
              <i className={item.icon} aria-hidden="true" />
            </span>

            <h3 className={styles.title}>
              <span className={styles.indexText}>{item.num}</span>
              <span className={styles.divider} aria-hidden="true">
                |
              </span>
              <span>{item.title}</span>
            </h3>
          </div>

          <p className={styles.summary}>{item.summary}</p>
          <p className={styles.tagline}>{item.tagline}</p>

          <div className={styles.heroAction}>
            <Button
              variant="gradient"
              size="lg"
              onClick={() => handleEnquiry(APP_DEV_PRODUCTS.consultationLabel)}
              icon={
                <i className="caseicon-long-arrow-right" aria-hidden="true" />
              }
            >
              {APP_DEV_PRODUCTS.consultationLabel}
            </Button>
          </div>
        </div>

        <div className={styles.heroMedia}>
          <div className={styles.imageFrame}>
            <Image
              src={item.image}
              alt={item.title}
              width={640}
              height={360}
              className={styles.productImage}
            />
          </div>
        </div>
      </div>

      <div className={styles.detailsBody}>
        <div className={styles.sectionBlock}>
          <div className={styles.blockHeader}>
            <span className={styles.blockIcon}>
              <i className="fas fa-bolt" aria-hidden="true" />
            </span>
            <h4 className={styles.blockHeading}>
              {APP_DEV_PRODUCTS.problemsHeading}
            </h4>
          </div>

          <div className={styles.problemsGrid}>
            {item.keyProblemsSolved.map((problem) => (
              <div key={problem.label} className={styles.problemTile}>
                <span className={styles.problemIcon} aria-hidden="true">
                  <i className="fas fa-check-circle" />
                </span>
                <strong className={styles.tileLabel}>{problem.label}</strong>
                <p className={styles.tileText}>{problem.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sectionBlock}>
          <div className={styles.blockHeader}>
            <span className={styles.blockIcon}>
              <i className="fas fa-layer-group" aria-hidden="true" />
            </span>
            <h4 className={styles.blockHeading}>
              {APP_DEV_PRODUCTS.featuresHeading}
            </h4>
          </div>

          <div className={styles.featuresGrid}>
            {item.coreFeatures.map((feature) => (
              <div key={feature.label} className={styles.featureTile}>
                <span className={styles.featureCheck} aria-hidden="true">
                  <i className="fas fa-check" />
                </span>
                <div className={styles.featureContent}>
                  <strong className={styles.tileLabel}>{feature.label}</strong>
                  <p className={styles.tileText}>{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footerGrid}>
          <div className={styles.audienceBox}>
            <div className={styles.blockHeader}>
              <span className={styles.blockIcon}>
                <i className="fas fa-users" aria-hidden="true" />
              </span>
              <h4 className={styles.blockHeading}>
                {APP_DEV_PRODUCTS.whoHeading}
              </h4>
            </div>
            <p className={styles.audienceText}>
              {item.whoItsFor.prefix}
              <strong>{item.whoItsFor.highlight}</strong>
              {item.whoItsFor.suffix}
            </p>
          </div>

          <div className={styles.nextStepsBox}>
            <div className={styles.nextStepsContent}>
              <span className={styles.nextStepsLabel}>
                {APP_DEV_PRODUCTS.nextStepsHeading}
              </span>
              <h4 className={styles.nextStepsTitle}>{item.nextStepsTitle}</h4>
              <p className={styles.nextStepsText}>{item.nextStepsText}</p>
            </div>
            <div className={styles.nextStepsAction}>
              <Button
                variant="light"
                size="md"
                onClick={() => handleEnquiry(APP_DEV_PRODUCTS.contactLabel)}
                icon={
                  <i className="caseicon-long-arrow-right" aria-hidden="true" />
                }
              >
                {APP_DEV_PRODUCTS.contactLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
