"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./ServicesMegaMenu.module.scss";
import { groupNavItemsByCategory } from "@/lib/navigation";

export default function ServicesMegaMenu({
  items,
  isOpen,
  pathname,
  onNavigate,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items || items.length === 0) return null;

  const groupedItems = groupNavItemsByCategory(items);
  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activeItem = items[safeIndex];

  return (
    <div
      className={`${styles.megaMenu} ${isOpen ? styles.megaMenuOpen : ""}`}
      role="region"
      aria-label="Services menu"
    >
      <div className={styles.panel}>
        <div className={styles.leftColumn}>
          {groupedItems.map((group) => (
            <div key={group.category} className={styles.categoryGroup}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryTitle}>{group.category}</span>
                <span className={styles.categoryLine} aria-hidden="true" />
              </div>

              <ul className={styles.itemList}>
                {group.items.map((sub) => {
                  const isHighlighted = sub.flatIndex === safeIndex;
                  const isCurrentRoute = pathname === sub.href;

                  return (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className={`${styles.itemRow} ${
                          isHighlighted ? styles.itemRowActive : ""
                        } ${isCurrentRoute ? styles.itemRowCurrent : ""}`}
                        onMouseEnter={() => setActiveIndex(sub.flatIndex)}
                        onFocus={() => setActiveIndex(sub.flatIndex)}
                        onClick={onNavigate}
                      >
                        <span
                          className={`${styles.iconBox} ${
                            isHighlighted ? styles.iconBoxActive : ""
                          }`}
                          aria-hidden="true"
                        >
                          <i className={sub.icon || "fas fa-shield-alt"} />
                        </span>

                        <span className={styles.itemContent}>
                          <span className={styles.itemTitle}>{sub.label}</span>
                          {sub.description && (
                            <span className={styles.itemDesc}>
                              {sub.description}
                            </span>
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

        <div className={styles.rightColumn}>
          <div className={styles.previewCard}>
            <div className={styles.previewBody}>
              {activeItem.badge && (
                <span className={styles.previewBadge}>{activeItem.badge}</span>
              )}

              <h3 className={styles.previewTitle}>{activeItem.label}</h3>

              {activeItem.description && (
                <p className={styles.previewDesc}>{activeItem.description}</p>
              )}

              {activeItem.highlights && activeItem.highlights.length > 0 && (
                <ul className={styles.highlightsList}>
                  {activeItem.highlights.map((highlight) => (
                    <li key={highlight} className={styles.highlightItem}>
                      <span className={styles.highlightDot} aria-hidden="true" />
                      <span className={styles.highlightText}>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href={activeItem.href}
              className={styles.previewCta}
              onClick={onNavigate}
            >
              <span>{activeItem.ctaLabel || `Explore ${activeItem.label}`}</span>
              <i className="caseicon-long-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
