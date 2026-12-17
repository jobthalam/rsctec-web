import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./CapabilityPanel.module.scss";

export default function CapabilityPanel({ item, totalCount }) {
  return (
    <div className={styles.detailPanel} role="tabpanel">
      <div className={styles.bgWatermark} aria-hidden="true">
        <Image
          src={item.bgIcon}
          alt=""
          width={260}
          height={260}
          className={styles.watermarkImg}
        />
      </div>

      <div className={styles.detailInner}>
        <div className={styles.detailTop}>
          <div className={styles.iconBox}>
            <Image
              src={item.icon}
              alt={item.title}
              width={42}
              height={42}
              className={styles.iconImg}
            />
          </div>
          <span className={styles.stepPill}>
            Capability {item.num} / 0{totalCount}
          </span>
        </div>

        <h3 className={styles.detailTitle}>{item.title}</h3>
        <p className={styles.detailDesc}>{item.desc}</p>

        <div className={styles.detailFooter}>
          <Link href="/contact" className={styles.ctaLink}>
            Discuss This Capability <i className="caseicon-long-arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}
