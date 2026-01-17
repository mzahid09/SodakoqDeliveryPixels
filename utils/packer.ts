import { Donor, PackedDonor } from "../types";

const DEFAULT_AREA_PER_DOLLAR = 50; // Visual scale factor (Pixels squared per dollar)

/**
 * Calculates dimensions using a Recursive Binary Partitioning Treemap algorithm.
 * This fills the container 100% without gaps, mimicking Finviz.
 */
export function packDonors(donors: Donor[], containerWidth: number, areaPerDollar: number = DEFAULT_AREA_PER_DOLLAR): { packedItems: PackedDonor[]; totalHeight: number } {
  const sorted = [...donors].sort((a, b) => b.amount - a.amount);
  
  if (sorted.length === 0) return { packedItems: [], totalHeight: 0 };

  // 1. Calculate Total Dimensions
  const totalValue = sorted.reduce((sum, d) => sum + d.amount, 0);
  const totalArea = totalValue * areaPerDollar;
  
  // Calculate height to maintain the area density based on fixed width
  // Total Area = Width * Height => Height = Total Area / Width
  const totalHeight = totalArea / containerWidth;

  const itemsWithValues = sorted.map(d => ({
    ...d,
    value: d.amount * areaPerDollar
  }));

  const packedItems: PackedDonor[] = [];

  // 2. Recursive Partition Function
  // Splits a rectangle (x,y,w,h) into two smaller rectangles based on weight of items
  function partition(items: typeof itemsWithValues, x: number, y: number, w: number, h: number) {
      if (items.length === 0) return;

      if (items.length === 1) {
          packedItems.push({
              ...items[0],
              x, y, w, h,
              rank: 0 // Placeholder, will set later
          });
          return;
      }

      // Calculate total weight of current group
      const total = items.reduce((s, i) => s + i.value, 0);
      
      // Find split point where weight is roughly half
      let half = 0;
      let splitIdx = 0;
      for (let i = 0; i < items.length; i++) {
          half += items[i].value;
          if (half >= total / 2) {
              splitIdx = i;
              break;
          }
      }
      
      // Ensure we don't isolate the last item unnecessarily unless it's the only split possible
      if (splitIdx >= items.length - 1 && items.length > 1) {
          splitIdx = items.length - 2;
      }

      const group1 = items.slice(0, splitIdx + 1);
      const group2 = items.slice(splitIdx + 1);

      const weight1 = group1.reduce((s, i) => s + i.value, 0);
      
      // Split along the LONGER axis to keep boxes squarish
      if (w >= h) {
          // Split vertically (x-axis split)
          const w1 = (weight1 / total) * w;
          partition(group1, x, y, w1, h);
          partition(group2, x + w1, y, w - w1, h);
      } else {
          // Split horizontally (y-axis split)
          const h1 = (weight1 / total) * h;
          partition(group1, x, y, w, h1);
          partition(group2, x, y + h1, w, h - h1);
      }
  }

  // Start recursion
  partition(itemsWithValues, 0, 0, containerWidth, totalHeight);

  // 3. Finalize Ranks
  // Sorting again ensures rank #1 corresponds to the largest amount, 
  // though the partition preserves general order, geometry might shift visually.
  packedItems.sort((a, b) => b.amount - a.amount);
  
  return { 
      packedItems: packedItems.map((p, i) => ({...p, rank: i + 1})), 
      totalHeight 
  };
}