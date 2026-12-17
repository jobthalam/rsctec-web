"use client";

import React from "react";
import Link from "next/link";
import styles from "./MobileServicesSubmenu.module.scss";
import { groupNavItemsByCategory } from "@/lib/navigation";

export default function MobileServicesSubmenu({ items, pathname, onNavigate }) {
  if (!items || items.length === 0) return null;

  const groupedItems = groupNavItemsByCategory(items);

  return (
    <div className={styles.submenuWrapper}>
      {groupedItems.map((group) => (
        <div key={group.category} className={styles.categoryGroup}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryTitle}>{group.category}</span>
            <span className={styles.categoryLine} aria-hidden="true" />
          </div>

          <ul className={styles.itemList}>
            {group.items.map((sub) => {
              const isSubActive = pathname === sub.href;

              return (
                <li key={sub.label}>
                  <Link
                    href={sub.href}
                    className={`${styles.itemCard} ${
                      isSubActive ? styles.itemCardActive : ""
                    }`}
                    onClick={onNavigate}
                  >
                    <span
                      className={`${styles.iconBox} ${
                        isSubActive ? styles.iconBoxActive : ""
                      }`}
                      aria-hidden="true"
                    >
                      <i className={sub.icon || "fas fa-shield-alt"} />
                    </span>

                    <span className={styles.itemContent}>
                      <span className={styles.itemTopRow}>
                        <span className={styles.itemTitle}>{sub.label}</span>
                        {sub.badge && (
                          <span className={styles.itemBadge}>{sub.badge}</span>
                        )}
                      </span>
                      {sub.description && (
                        <span className={styles.itemDesc}>{sub.description}</span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
