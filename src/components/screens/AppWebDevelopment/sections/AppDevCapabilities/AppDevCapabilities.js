"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import CapabilityPanel from "./components/CapabilityPanel/CapabilityPanel";
import { APP_DEV_CAPABILITIES } from "@/constants/appDevData";
import styles from "./AppDevCapabilities.module.scss";

export default function AppDevCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem =
    APP_DEV_CAPABILITIES.items[activeIndex] || APP_DEV_CAPABILITIES.items[0];

  return (
    <section id="capabilities" className={styles.section}>
      <Container className={styles.container}>
        <SectionHeader
          subtitle={APP_DEV_CAPABILITIES.eyebrow}
          title={APP_DEV_CAPABILITIES.title}
          description={APP_DEV_CAPABILITIES.description}
          variant="dark"
          alignment="left"
          className={styles.header}
        />

        <div className={styles.explorer}>
          <div
            className={styles.tabList}
            role="tablist"
            aria-label="Core Capabilities"
          >
            {APP_DEV_CAPABILITIES.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.active : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className={styles.tabNum}>{item.num}</span>
                  <span className={styles.tabTitle}>{item.title}</span>
                  <i
                    className={`caseicon-long-arrow-right ${styles.tabArrow}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <CapabilityPanel
            key={activeItem.num}
            item={activeItem}
            totalCount={APP_DEV_CAPABILITIES.items.length}
          />
        </div>
      </Container>
    </section>
  );
}
