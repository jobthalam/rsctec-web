import React from "react";
import AppDevHero from "./sections/AppDevHero/AppDevHero";
import AppDevOverview from "./sections/AppDevOverview/AppDevOverview";
import AppDevCapabilities from "./sections/AppDevCapabilities/AppDevCapabilities";
import AppDevProcess from "./sections/AppDevProcess/AppDevProcess";
import AppDevWhyUs from "./sections/AppDevWhyUs/AppDevWhyUs";
import AppDevProducts from "./sections/AppDevProducts/AppDevProducts";
import AppDevCTA from "./sections/AppDevCTA/AppDevCTA";
import styles from "./AppWebDevelopment.module.scss";

export default function AppWebDevelopment() {
  return (
    <main className={styles.page}>
      <AppDevHero />
      <AppDevOverview />
      <AppDevCapabilities />
      <AppDevProcess />
      <AppDevWhyUs />
      <AppDevProducts />
      <AppDevCTA />
    </main>
  );
}
