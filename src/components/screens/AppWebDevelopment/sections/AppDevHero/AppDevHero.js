import React from "react";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button/Button";
import { APP_DEV_HERO } from "@/constants/appDevData";
import styles from "./AppDevHero.module.scss";

export default function AppDevHero() {
  return (
    <PageHero
      title={APP_DEV_HERO.title}
      subtitle={APP_DEV_HERO.subtitle}
      description={APP_DEV_HERO.description}
      breadcrumb={APP_DEV_HERO.breadcrumb}
      bgImage={APP_DEV_HERO.bgImage}
      className={styles.hero}
    >
      <div className={styles.heroAction}>
        <Button href={APP_DEV_HERO.ctaHref} variant="primary" size="lg">
          {APP_DEV_HERO.ctaLabel}
        </Button>
      </div>
    </PageHero>
  );
}
