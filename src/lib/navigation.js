/**
 * Groups navigation submenu items by their `category` property while
 * preserving original order and each item's flat index.
 */
export function groupNavItemsByCategory(items = []) {
  const groups = [];
  const categoryMap = new Map();

  items.forEach((item, index) => {
    const categoryName = item.category || "Services";
    if (!categoryMap.has(categoryName)) {
      const group = { category: categoryName, items: [] };
      categoryMap.set(categoryName, group);
      groups.push(group);
    }
    categoryMap.get(categoryName).items.push({ ...item, flatIndex: index });
  });

  return groups;
}
