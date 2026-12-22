import React from "react";
import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/common/SectionHeader/SectionHeader";
import ProductCard from "./components/ProductCard/ProductCard";
import { APP_DEV_PRODUCTS } from "@/constants/appDevData";
import styles from "./AppDevProducts.module.scss";

export default function AppDevProducts() {
  return (
    <section id="products" className={styles.section}>
      <Container className={styles.container}>
        <SectionHeader
          title={APP_DEV_PRODUCTS.title}
          description={APP_DEV_PRODUCTS.description}
          variant="light"
          alignment="left"
          className={styles.header}
        />

        <div className={styles.cardsStack}>
          {APP_DEV_PRODUCTS.items.map((item, idx) => (
            <ProductCard key={item.title} item={item} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
