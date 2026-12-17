"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./DesktopNav.module.scss";
import { NAVIGATION_LINKS } from "@/constants/constants";
import ServicesMegaMenu from "@/components/layout/DesktopNav/components/ServicesMegaMenu/ServicesMegaMenu";

export default function DesktopNav() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const pathname = usePathname();

  const isLinkActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname?.startsWith(href + "/");
  };

  const isParentActive = (item) => {
    if (isLinkActive(item.href)) return true;
    if (item.submenu && item.submenu.length > 0) {
      return item.submenu.some((sub) => isLinkActive(sub.href));
    }
    return false;
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setActiveDropdown(null);
    }
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActiveDropdown(null);
    }
  };

  return (
    <nav
      className={styles.desktopNav}
      aria-label="Main Navigation"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <ul className={styles.menu}>
        {NAVIGATION_LINKS.map((item, index) => {
          const hasSubmenu = Boolean(item.submenu && item.submenu.length > 0);
          const isOpen = activeDropdown === index;
          const isActive = isParentActive(item);

          return (
            <li
              key={item.label}
              className={`${styles.menuItem} ${hasSubmenu ? styles.hasDropdown : ""} ${
                item.megaMenu ? styles.menuItemMega : ""
              } ${isOpen ? styles.dropdownTriggerOpen : ""}`}
              onMouseEnter={() => hasSubmenu && setActiveDropdown(index)}
              onMouseLeave={() => hasSubmenu && setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={`${styles.menuLink} ${isActive ? styles.active : ""}`}
                aria-expanded={hasSubmenu ? isOpen : undefined}
                aria-haspopup={hasSubmenu ? "true" : undefined}
                onFocus={() => hasSubmenu && setActiveDropdown(index)}
                onClick={() => setActiveDropdown(null)}
              >
                {item.label}
                {hasSubmenu && (
                  <i className={`caseicon-angle-arrow-down ${styles.dropdownArrow}`} />
                )}
              </Link>

              {hasSubmenu && item.megaMenu ? (
                <ServicesMegaMenu
                  items={item.submenu}
                  isOpen={isOpen}
                  pathname={pathname}
                  onNavigate={() => setActiveDropdown(null)}
                />
              ) : (
                hasSubmenu && (
                  <div className={`${styles.dropdown} ${isOpen ? styles.dropdownOpen : ""}`}>
                    <ul className={styles.dropdownList}>
                      {item.submenu.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <li key={sub.label} className={styles.dropdownItem}>
                            <Link
                              href={sub.href}
                              className={`${styles.dropdownLink} ${
                                isSubActive ? styles.active : ""
                              }`}
                              onClick={() => setActiveDropdown(null)}
                            >
                              <span className={styles.dropdownLabel}>{sub.label}</span>
                              {sub.description && (
                                <span className={styles.dropdownDesc}>
                                  {sub.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
